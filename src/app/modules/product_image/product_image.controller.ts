import type { Context, Handler } from "hono";
import type {
  ProductImageUploadEnv,
  UploadedProductImage,
} from "../../Ultis/UploadImage";
import { sendResponse } from "../../helper/sendResponse";
import { productImageService } from "./product_image.service";
import {
  type CreateProductImageFormInput,
  productImageIdSchema,
  updateProductImageSchema,
} from "./product_image.validation";

const createProductImage = async (c: Context<ProductImageUploadEnv>) => {
  const body = await c.req.json();

  const productImages = await productImageService.createProductImage(body);

  return sendResponse(
    c,
    "Product images created successfully",
    productImages,
    201,
  );
};

const getAllProductImages: Handler<ProductImageUploadEnv> = async (c) => {
  const productImages = await productImageService.getAllProductImages();

  return sendResponse(c, "Product images fetched successfully", productImages);
};

const getProductImageById: Handler<ProductImageUploadEnv> = async (c) => {
  const id = productImageIdSchema.parse(c.req.param("id"));
  const productImage = await productImageService.getProductImageById(id);

  return sendResponse(c, "Product image fetched successfully", productImage);
};

const updateProductImage: Handler<ProductImageUploadEnv> = async (c) => {
  const id = productImageIdSchema.parse(c.req.param("id"));
  const body = updateProductImageSchema.parse(await c.req.json());
  const productImage = await productImageService.updateProductImage(id, body);

  return sendResponse(c, "Product image updated successfully", productImage);
};

const deleteProductImage: Handler<ProductImageUploadEnv> = async (c) => {
  const id = productImageIdSchema.parse(c.req.param("id"));
  const productImage = await productImageService.deleteProductImage(id);

  return sendResponse(c, "Product image deleted successfully", productImage);
};

export const productImageController = {
  createProductImage,
  getAllProductImages,
  getProductImageById,
  updateProductImage,
  deleteProductImage,
};
