import type { Context } from "hono";
import { mkdir } from "node:fs/promises";
import { join, parse } from "node:path";

type ParseBodyOptions = {
  uploadDir?: string;
  quality?: number;
};

export const parseBody = async <T = Record<string, unknown>>(
  c: Context,
  options: ParseBodyOptions = {}
): Promise<T> => {
  const {
    uploadDir = "./uploads",
    quality = 100,
  } = options;

  const contentType = c.req.header("content-type") ?? "";

  // Multipart form-data
  if (contentType.includes("multipart/form-data")) {
    const rawBody = await c.req.parseBody({
      all: true,
    });

    await mkdir(uploadDir, { recursive: true });

    const saveFile = async (file: File): Promise<string> => {
      const { name, ext } = parse(file.name);

      const fileName = `${name}-${crypto.randomUUID()}`;

      // Image conversion
      if (file.type.startsWith("image/")) {
        const bytes = await new Bun.Image(file)
          .webp({ quality })
          .bytes();

        const filePath = join(
          uploadDir,
          `${fileName}.webp`
        );

        await Bun.write(filePath, bytes);

        return filePath;
      }

      // Other file types
      const filePath = join(
        uploadDir,
        `${fileName}${ext}`
      );

      await Bun.write(filePath, file);
      return filePath;
    };

    const processValue = async (
      value: unknown
    ): Promise<unknown> => {
      if (value instanceof File) {
        return saveFile(value);
      }

      if (Array.isArray(value)) {
        return Promise.all(value.map(processValue));
      }

      return value;
    };

    const entries = await Promise.all(
      Object.entries(rawBody).map(async ([key, value]) => [
        key,
        await processValue(value),
      ])
    );

    return Object.fromEntries(entries) as T;
  }

  // URL-encoded form
  if (contentType.includes("application/x-www-form-urlencoded")) {
    return (await c.req.parseBody({ all: true })) as T;
  }

  // JSON payload
  return await c.req.json<T>();
};
