import { Hono, type Context, type MiddlewareHandler, type Next } from "hono";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "node:path";

const app = new Hono();

// Ensure the uploads directory exists
const TAHMAS_DIR = "./uploads/thumbs";
await mkdir(TAHMAS_DIR, { recursive: true });

const PRODUCT_DIR = "./uploads/products";
await mkdir(PRODUCT_DIR, { recursive: true });

const USER_DIR = "./uploads/users";
await mkdir(USER_DIR, { recursive: true });

const CATEGORY_DIR = "./uploads/categories";
await mkdir(CATEGORY_DIR, { recursive: true });


export type UploadedProductImage = {
  thumbnailFilePath: string;
  productPath: string;
  sort: number;
};

export type ProductImageUploadEnv = {
  Variables: {
    images: UploadedProductImage[];
    body: Record<string, unknown>;
  };
};

// upload Product Function -------------------------------------------------
export const UploadProductImage: MiddlewareHandler<
  ProductImageUploadEnv
> = async (c, next) => {
  const rawBody = await c.req.parseBody({ all: true });
  const files = rawBody["images"];

  const fileArray = (Array.isArray(files) ? files : [files]).filter(
    (file): file is File => file instanceof File,
  );

  if (fileArray.length === 0) {
    return c.text("No valid image files uploaded", 400);
  }

  const productImages = await Promise.all(
    fileArray.map(async (file, index) => {
      const { name: nameOnly } = parse(file.name);

      // 1. upload Product image
      const ProductresizedBytes = await new Bun.Image(file)
        .resize(900, 900, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 80 })
        .bytes();

      const fileName = `${nameOnly}.webp`;
      const productPath = join(PRODUCT_DIR, fileName);

      await Bun.write(productPath, ProductresizedBytes);

      // 2. upload Thumbnail image
      const ThumbnailresizedBytes = await new Bun.Image(file)
        .resize(300, 300, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 80 })
        .bytes();

      const thumbnailFileName = `${nameOnly}_thumbnail.webp`;
      const thumbnailFilePath = join(TAHMAS_DIR, thumbnailFileName);

      await Bun.write(thumbnailFilePath, ThumbnailresizedBytes);

      return {
        thumbImg: thumbnailFilePath,
        largeImg: productPath,
        sort: index + 1,
        altText: rawBody.altText,
        productId: rawBody.productId,
      };
    }),
  );

  c.req.json = async <T = unknown>(): Promise<T> => productImages as T;
  await next();
};

// upload User Image Function -------------------------------------------------
export const UploadUserImage = async (c: Context, next: Next) => {
  const body = await c.req.parseBody();
  const file = body["image"];

  if (!(file instanceof File)) {
    return null;
  }

  const { name } = parse(file.name);
  // 1. upload User image
  const UserResizedBytes = await new Bun.Image(file)
    .resize(900, 900, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .bytes();

  const fileName = `${name}.webp`;
  const profileImg = join(USER_DIR, fileName);

  await Bun.write(profileImg, UserResizedBytes);

  c.req.json = async <T = unknown>(): Promise<T> => profileImg as T;

  await next();
};

// upload Category Image Function -------------------------------------------------
export const categoryImage = async (c: Context, next: Next) => {
  const body = await c.req.parseBody();
  const file = body["image"];

  if (!(file instanceof File)) {
    return c.json(
      {
        success: false,
        message: "Image is required",
      },
      400,
    );
  }

  const { name } = parse(file.name);
  const resizedBytes = await new Bun.Image(file)
    .resize(900, 900, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .bytes();

  const fileName = `${Date.now()}-${name}.webp`;
  const imageUrl = join(CATEGORY_DIR, fileName).replace(/\\/g, "/");

  await Bun.write(imageUrl, resizedBytes);

  const payload = {
    name: body["name"],
    slug: body["slug"],
    description: body["description"],
    showTop: body["showTop"] === "true",
    ...(body["sortOrder"] !== undefined
      ? { sortOrder: Number(body["sortOrder"]) }
      : {}),
    imageUrl,
  };

  c.req.json = async <T = unknown>(): Promise<T> => payload as T;

  await next();
};
