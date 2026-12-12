import { asc, eq } from "drizzle-orm";
import { db } from "../../db";
import { productImages } from "./product_image.schema";
import type {
  CreateProductImageInput,
  UpdateProductImageInput,
} from "./product_image.validation";

const createProductImage = async (data: CreateProductImageInput[]) => {
  console.log(data);
  const productImage = await db.insert(productImages).values(data).returning();

  return productImage;
};

const getAllProductImages = async () => {
  return db
    .select()
    .from(productImages)
    .orderBy(asc(productImages.sort), asc(productImages.id));
};

const getProductImageById = async (id: number) => {
  const [productImage] = await db
    .select()
    .from(productImages)
    .where(eq(productImages.id, id))
    .limit(1);

  return productImage ?? null;
};

const updateProductImage = async (
  id: number,
  data: UpdateProductImageInput,
) => {
  const [productImage] = await db
    .update(productImages)
    .set(data)
    .where(eq(productImages.id, id))
    .returning();

  return productImage ?? null;
};

const deleteProductImage = async (id: number) => {
  const [productImage] = await db
    .delete(productImages)
    .where(eq(productImages.id, id))
    .returning();

  return productImage ?? null;
};

export const productImageRepository = {
  createProductImage,
  getAllProductImages,
  getProductImageById,
  updateProductImage,
  deleteProductImage,
};
