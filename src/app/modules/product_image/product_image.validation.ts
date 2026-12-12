import { z } from "zod";

const productImageFields = {
  productId: z.number().int().positive(),
  altText: z.string().min(1).max(255),
  sort: z.number().int(),
  largeImg: z.string().min(1),
  thumbImg: z.string().min(1),
};

export const createProductImageSchema = z.object(productImageFields);

export const createProductImageFormSchema = z.object({
  productId: z.coerce.number().int().positive(),
  altText: z.string().min(1).max(255),
  sort: z.coerce.number().int().optional(),
});

export const updateProductImageSchema = z
  .object(productImageFields)
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export const productImageIdSchema = z.coerce.number().int().positive();

export type CreateProductImageInput = z.infer<typeof createProductImageSchema>;
export type CreateProductImageFormInput = z.infer<
  typeof createProductImageFormSchema
>;
export type UpdateProductImageInput = z.infer<typeof updateProductImageSchema>;
