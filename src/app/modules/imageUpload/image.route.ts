import { mkdir } from "node:fs/promises";
import { join } from "node:path";

// Ensure the uploads directory exists
const UPLOAD_DIR = "./uploads";
await mkdir(UPLOAD_DIR, { recursive: true });

export const ResizeImage = async (c: any) => {
  const body = await c.req.parseBody();
  const file = body["image"];

  if (!(file instanceof File)) {
    return c.text("No valid image file uploaded", 400);
  }

  // // Runs decode -> transform -> encode on a worker thread
  // const resized = await new Bun.Image(file, {
  //   autoOrient: true,
  //   maxPixels: 4096 * 4096,
  // })
  //   .resize(400, 400, { fit: "inside", withoutEnlargement: true })
  //   .webp({ quality: 80 })
  //   .blob();

  // return c.body(resized, 200, {
  //   "Content-Type": "image/webp",
  // });

  // 1. Resize and encode the image
  const resizedBytes = await new Bun.Image(file)
    .resize(400, 400, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .bytes();

  // 2. Generate a unique filename
  const fileName = `${crypto.randomUUID()}.webp`;
  const filePath = join(UPLOAD_DIR, fileName);

  // 3. Save directly to disk using Bun.write()
  await Bun.write(filePath, resizedBytes);

  return c.json({
    message: "Image resized and saved successfully",
    path: filePath,
  });
};
