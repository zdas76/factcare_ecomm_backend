import { AppError } from "../../Ultis/AppError";
import { productImageRepository } from "./product_image.repository";
import type {
  CreateProductImageInput,
  UpdateProductImageInput,
} from "./product_image.validation";

const createProductImage = (data: CreateProductImageInput[]) =>
  productImageRepository.createProductImage(data);

const getAllProductImages = () => productImageRepository.getAllProductImages();

const getProductImageById = async (id: number) => {
  const productImage = await productImageRepository.getProductImageById(id);
  if (!productImage) {
    throw new AppError(
      "Product image not found",
      404,
      "PRODUCT_IMAGE_NOT_FOUND",
    );
  }
  return productImage;
};

const updateProductImage = async (
  id: number,
  data: UpdateProductImageInput,
) => {
  const productImage = await productImageRepository.updateProductImage(
    id,
    data,
  );
  if (!productImage) {
    throw new AppError(
      "Product image not found",
      404,
      "PRODUCT_IMAGE_NOT_FOUND",
    );
  }
  return productImage;
};

const deleteProductImage = async (id: number) => {
  const productImage = await productImageRepository.deleteProductImage(id);
  if (!productImage) {
    throw new AppError(
      "Product image not found",
      404,
      "PRODUCT_IMAGE_NOT_FOUND",
    );
  }
  return productImage;
};

export const productImageService = {
  createProductImage,
  getAllProductImages,
  getProductImageById,
  updateProductImage,
  deleteProductImage,
};
