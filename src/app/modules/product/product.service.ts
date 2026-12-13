import { HTTPException } from "hono/http-exception";
import { PRODUCT_MESSAGES } from "./product.constants";
import type { TCreateProduct, TUpdateProduct } from "./product.validation";
import { productRepository } from "./product.repository";




// Create product
export const createProduct = async (data: TCreateProduct) => {
  // Check duplicate slug
  const existingSlug = await productRepository.findProductByNameAndSlug(data.name, data.slug);
  if (existingSlug) {
    throw new HTTPException(409, {
      message: PRODUCT_MESSAGES.SLUG_EXISTS + " " + PRODUCT_MESSAGES.NAME_EXISTS,
    });
  }
  return await productRepository.createProduct(data)
};

// Get all products
export const getAllProducts = async (query: {}) => {
  return await productRepository.getAllProduct();
};

// Get product by ID
export const getProductById = async (id: number) => {
  const product = await productRepository.getProductById(id);
  return product;
};

// Get product by slug
export const getProductBySlug = async (slug: string) => {
  const product = await productRepository.findProductByNameAndSlug(slug);

  if (!product) {
    throw new HTTPException(404, {
      message: PRODUCT_MESSAGES.NOT_FOUND,
    });
  }
  return product;
};


// Delete product
// export const deleteProduct = async (id: number) => {
//   const existingProduct = await productRepository.getProductByNameAndSlug(id);

//   if (!existingProduct) {
//     throw new HTTPException(404, {
//       message: PRODUCT_MESSAGES.NOT_FOUND,
//     });
//   }

//   return productRepository.deleteProduct(id);
// };
export const productService = {
  createProduct,
  getAllProducts,
  getProductById,
  getProductBySlug
}