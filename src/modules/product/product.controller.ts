import type { Handler } from "hono";

import * as productService from "./product.service";

import { PRODUCT_MESSAGES } from "./product.constants";

import type {
  CreateProductInput,
  UpdateProductInput,
  ProductIdInput,
  ProductQueryInput,
} from "./product.validation";

// Create product
export const createProduct: Handler = async (c) => {
  const body = c.req.valid("json") as CreateProductInput;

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
  const query = c.req.valid("query") as ProductQueryInput;

  const result = await productService.getAllProducts(query);

  return c.json({
    success: true,
    message: PRODUCT_MESSAGES.FETCHED,
    ...result,
  });
};

// Get product by ID
export const getProductById: Handler = async (c) => {
  const { id } = c.req.valid("param") as ProductIdInput;

  const product = await productService.getProductById(id);

  return c.json({
    success: true,
    message: PRODUCT_MESSAGES.FOUND,
    data: product,
  });
};

// Get product by slug
export const getProductBySlug: Handler = async (c) => {
  const { slug } = c.req.valid("param") as {
    slug: string;
  };

  const product = await productService.getProductBySlug(slug);

  return c.json({
    success: true,
    message: PRODUCT_MESSAGES.FOUND,
    data: product,
  });
};

// Update product
export const updateProduct: Handler = async (c) => {
  const { id } = c.req.valid("param") as ProductIdInput;

  const body = c.req.valid("json") as UpdateProductInput;

  const product = await productService.updateProduct(id, body);

  return c.json({
    success: true,
    message: PRODUCT_MESSAGES.UPDATED,
    data: product,
  });
};

// Delete product
export const deleteProduct: Handler = async (c) => {
  const { id } = c.req.valid("param") as ProductIdInput;

  const product = await productService.deleteProduct(id);

  return c.json({
    success: true,
    message: PRODUCT_MESSAGES.DELETED,
    data: product,
  });
};
