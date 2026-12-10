import { z } from "zod";

export const createSubCategorySchema = z.object({
    parentId: z.number().int().positive(),
    name: z.string().min(2).max(100),
    slug: z.string().min(2).max(100),
    description: z.string().max(255).optional(),
    imageUrl: z.string().url().optional(),
    sortOrder: z.number().int().optional(),
    isActive: z.boolean().optional(),
});

export const updateSubCategorySchema = z.object({
    parentId: z.number().int().positive().optional(),
    name: z.string().min(2).max(100).optional(),
    slug: z.string().min(2).max(100).optional(),
    description: z.string().max(255).optional().nullable(),
    imageUrl: z.string().url().optional().nullable(),
    sortOrder: z.number().int().optional(),
    isActive: z.boolean().optional(),
});

export type TCreateSubCategory = z.infer<typeof createSubCategorySchema>;
export type TUpdateSubCategory = z.infer<typeof updateSubCategorySchema>;