import { z } from "zod";

// Create product
export const createProductSchema = z
  .object({
    name: z.string().trim().min(2).max(255),
    Made_in: z.string().trim().min(2).max(255).optional(),
    description: z.string().optional().nullable(),
    short_description: z.string().optional().nullable(),
    sub_category_id: z.coerce.number().int().positive(),
    product_type: z.enum(["simple", "variable"]),
    status: z.enum(["published", "unpublished"]),
    stock: z.enum(["in_stock", "out_of_stock", "upcoming"]),
    unit_id: z.coerce.number().int().positive(),
    mrp: z.coerce.number().positive().optional().nullable(),
    sale_price: z.coerce.number().positive(),
    offer_price: z.coerce.number().positive().optional().nullable(),
    meta_title: z.string().trim().max(255).optional().nullable(),
    warning: z.string().trim().max(255).optional().nullable(),
    meta_description: z.string().trim().max(255).optional().nullable(),
    slug: z.string().trim().min(2).max(255),
    sku: z.string().trim().max(100).optional().nullable(),
    is_deleted: z.boolean().optional().default(false),
  }).superRefine((data, ctx) => {
    // MRP must be greater than or equal to sale price
    if (data.mrp != null && data.mrp < data.sale_price) {
      ctx.addIssue({
        code: "custom",
        path: ["mrp"],
        message: "MRP must be greater than or equal to sale price",
      });
    }
    // Offer price must be less than sale price
    if (data.offer_price != null && data.offer_price <= data.sale_price) {
      ctx.addIssue({
        code: "custom",
        path: ["offer_price"],
        message: "Offer price must be less than sale price",
      });
    }
    // Offer price must be less than MRP
    if (
      data.offer_price != null &&
      data.mrp != null &&
      data.offer_price >= data.mrp
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["offer_price"],
        message: "Offer price must be less than MRP",
      });
    }
  });


export type TCreateProduct = z.infer<typeof createProductSchema>;

// Update product (PATCH)
export const updateProductSchema = createProductSchema
  .omit({
    is_deleted: true,
  })
  .partial();

export type TUpdateProduct = z.infer<typeof updateProductSchema>;