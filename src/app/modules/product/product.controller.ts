import type { Handler } from "hono";


import { PRODUCT_MESSAGES } from "./product.constants";
import { TCreateProduct } from "./product.validation";
import { productService } from "./product.service";


// Create product
export const createProduct: Handler = async (c) => {
  const body = await c.req.json() as TCreateProduct;
  const product = await productService.createProduct(body);
  return c.json(
    {
      success: true,
      message: PRODUCT_MESSAGES.CREATED,
      data: product,
    },
    201,
  );
};

// Get all products
export const getAllProducts: Handler = async (c) => {
  const query = c.req.query() as Record<string, string>;
  const result = await productService.getAllProducts(query);
  return c.json({
    success: true,
    message: PRODUCT_MESSAGES.FETCHED,
    data: result,
  });
};

// Get product by ID
// export const getProductById: Handler = async (c) => {
//   const { id } = c.req.query()

//   const product = await productService.getProductById(Number(id));

//   return c.json({
//     success: true,
//     message: PRODUCT_MESSAGES.FOUND,
//     data: product,
//   });
// };

// Get product by slug
// export const getProductBySlug: Handler = async (c) => {
//   const { slug } = c.req.query() as {
//     slug: string;
//   };
//   const product = await productService(slug);

//   return c.json({
//     success: true,
//     message: PRODUCT_MESSAGES.FOUND,
//     data: product,
//   });
// };

// Update product
// export const updateProduct: Handler = async (c) => {
//   const { id } = c.req.query();

//   const body = await c.req.json()

//   const product = await productService.updateProduct(id, body);

//   return c.json({
//     success: true,
//     message: PRODUCT_MESSAGES.UPDATED,
//     data: product,
//   });
// };

// Delete product
// export const deleteProduct: Handler = async (c) => {
//   const { id } = c.req.query()
//   const product = await productService.deleteProduct(Number(id));
//   return c.json({
//     success: true,
//     message: PRODUCT_MESSAGES.DELETED,
//     data: product,
//   });
// };


export const productController = {
  createProduct,
  getAllProducts,
  // getProductById,
}