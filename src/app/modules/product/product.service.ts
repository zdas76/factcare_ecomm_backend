import { HTTPException } from "hono/http-exception";

import * as productRepository from "./product.repository";

import { PRODUCT_MESSAGES } from "./product.constants";

import type {
  CreateProductInput,
  UpdateProductInput,
} from "./product.validation";

import type { ProductQuery, NewProduct } from "./product.types";

// Create product
export const createProduct = async (input: CreateProductInput) => {
  // Check duplicate slug
  const existingSlug = await productRepository.findProductBySlug(input.slug);

  if (existingSlug) {
    throw new HTTPException(409, {
      message: PRODUCT_MESSAGES.SLUG_EXISTS,
    });
  }

  // Check duplicate SKU
  if (input.sku) {
    const existingSku = await productRepository.findProductBySku(input.sku);

    if (existingSku) {
      throw new HTTPException(409, {
        message: PRODUCT_MESSAGES.SKU_EXISTS,
      });
    }
  }

  const productData: NewProduct = {
    ...input,
    price: String(input.price),
    compareAtPrice:
      input.compareAtPrice == null ? null : String(input.compareAtPrice),
  };

  return productRepository.createProduct(productData);
};

// Get all products
export const getAllProducts = async (query: ProductQuery) => {
  return productRepository.findAllProducts(query);
};

// Get product by ID
export const getProductById = async (id: number) => {
  const product = await productRepository.findProductById(id);

  if (!product) {
    throw new HTTPException(404, {
      message: PRODUCT_MESSAGES.NOT_FOUND,
    });
  }

  return product;
};

// Get product by slug
export const getProductBySlug = async (slug: string) => {
  const product = await productRepository.findProductBySlug(slug);

  if (!product) {
    throw new HTTPException(404, {
      message: PRODUCT_MESSAGES.NOT_FOUND,
    });
  }

  return product;
};

// Update product
export const updateProduct = async (id: number, input: UpdateProductInput) => {
  const existingProduct = await productRepository.findProductById(id);

  if (!existingProduct) {
    throw new HTTPException(404, {
      message: PRODUCT_MESSAGES.NOT_FOUND,
    });
  }

  // Check duplicate slug
  if (input.slug) {
    const existingSlug = await productRepository.findProductBySlugExceptId(
      input.slug,
      id,
    );

    if (existingSlug) {
      throw new HTTPException(409, {
        message: PRODUCT_MESSAGES.SLUG_EXISTS,
      });
    }
  }

  // Check duplicate SKU
  if (input.sku) {
    const existingSku = await productRepository.findProductBySku(input.sku);

    if (existingSku && existingSku.id !== id) {
      throw new HTTPException(409, {
        message: PRODUCT_MESSAGES.SKU_EXISTS,
      });
    }
  }

  // Validate final price combination
  const finalPrice = input.price ?? Number(existingProduct.price);

  const finalCompareAtPrice =
    input.compareAtPrice === undefined
      ? existingProduct.compareAtPrice
      : input.compareAtPrice;

  if (
    finalCompareAtPrice !== null &&
    finalCompareAtPrice !== undefined &&
    Number(finalCompareAtPrice) < finalPrice
  ) {
    throw new HTTPException(400, {
      message: "Compare-at price must be greater than or equal to price",
    });
  }

  const updateData: Partial<NewProduct> = {
    ...input,

    ...(input.price !== undefined && {
      price: String(input.price),
    }),

    ...(input.compareAtPrice !== undefined && {
      compareAtPrice:
        input.compareAtPrice === null ? null : String(input.compareAtPrice),
    }),
  };

  return productRepository.updateProduct(id, updateData);
};

// Delete product
export const deleteProduct = async (id: number) => {
  const existingProduct = await productRepository.findProductById(id);

  if (!existingProduct) {
    throw new HTTPException(404, {
      message: PRODUCT_MESSAGES.NOT_FOUND,
    });
  }

  return productRepository.deleteProduct(id);
};
