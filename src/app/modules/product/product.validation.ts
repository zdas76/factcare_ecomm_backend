import { z } from "zod";

import {
  PRODUCT_DEFAULTS,
  PRODUCT_SORT_FIELDS,
  PRODUCT_SORT_ORDERS,
} from "./product.constants";

// Create product
export const createProductSchema = z
  .object({
    name: z.string().trim().min(2).max(255),

    slug: z
      .string()
      .trim()
      .min(2)
      .max(255)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

    sku: z.string().trim().max(100).optional().nullable(),

    description: z.string().optional().nullable(),

    price: z.coerce.number().positive().finite(),

    compareAtPrice: z.coerce.number().positive().finite().optional().nullable(),

    categoryId: z.coerce.number().int().positive().optional().nullable(),

    brandId: z.coerce.number().int().positive().optional().nullable(),

    isActive: z.boolean().optional(),
  })
  .refine(
    (data) => data.compareAtPrice == null || data.compareAtPrice >= data.price,
    {
      message: "Compare-at price must be greater than or equal to price",
      path: ["compareAtPrice"],
    },
  );

// Update product
export const updateProductSchema = createProductSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  })
  .refine(
    (data) =>
      data.price === undefined ||
      data.compareAtPrice == null ||
      data.compareAtPrice >= data.price,
    {
      message: "Compare-at price must be greater than or equal to price",
      path: ["compareAtPrice"],
    },
  );

// Product ID
export const productIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

// Product slug
export const productSlugSchema = z.object({
  slug: z.string().min(1),
});

// Product list query
export const productQuerySchema = z
  .object({
    page: z.coerce.number().int().positive().default(PRODUCT_DEFAULTS.PAGE),

    limit: z.coerce
      .number()
      .int()
      .positive()
      .max(PRODUCT_DEFAULTS.MAX_LIMIT)
      .default(PRODUCT_DEFAULTS.LIMIT),

    search: z.string().optional(),

    categoryId: z.coerce.number().int().positive().optional(),

    brandId: z.coerce.number().int().positive().optional(),

    minPrice: z.coerce.number().min(0).optional(),

    maxPrice: z.coerce.number().min(0).optional(),

    isActive: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),

    sortBy: z.enum(PRODUCT_SORT_FIELDS).default("createdAt"),

    sortOrder: z.enum(PRODUCT_SORT_ORDERS).default("desc"),
  })
  .refine(
    (data) =>
      data.minPrice === undefined ||
      data.maxPrice === undefined ||
      data.minPrice <= data.maxPrice,
    {
      message: "Minimum price cannot exceed maximum price",
      path: ["minPrice"],
    },
  );

// Inferred types
export type CreateProductInput = z.infer<typeof createProductSchema>;

export type UpdateProductInput = z.infer<typeof updateProductSchema>;

export type ProductIdInput = z.infer<typeof productIdSchema>;

export type ProductQueryInput = z.infer<typeof productQuerySchema>;
