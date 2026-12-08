import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";

import * as productController from "./product.controller";

import {
  createProductSchema,
  updateProductSchema,
  productIdSchema,
  productSlugSchema,
  productQuerySchema,
} from "./product.validation";

const productRoutes = new Hono();

// GET /products
productRoutes.get(
  "/",
  zValidator("query", productQuerySchema),
  productController.getAllProducts,
);

// POST /products
productRoutes.post(
  "/",
  zValidator("json", createProductSchema),
  productController.createProduct,
);

// GET /products/slug/:slug
// Keep this route before /:id
productRoutes.get(
  "/slug/:slug",
  zValidator("param", productSlugSchema),
  productController.getProductBySlug,
);

// GET /products/:id
productRoutes.get(
  "/:id",
  zValidator("param", productIdSchema),
  productController.getProductById,
);

// PATCH /products/:id
productRoutes.patch(
  "/:id",
  zValidator("param", productIdSchema),
  zValidator("json", updateProductSchema),
  productController.updateProduct,
);

// DELETE /products/:id
productRoutes.delete(
  "/:id",
  zValidator("param", productIdSchema),
  productController.deleteProduct,
);

export default productRoutes;
