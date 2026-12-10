import { z } from "zod";

export const createCategorySchema = z.object({
    name: z.string().min(2).max(100),
    slug: z.string().min(2).max(100),
    description: z.string().max(255).optional(),
    imageUrl: z.string().url().optional(),
    showTop: z.boolean(),
    sortOrder: z.number().int().optional(),
});

export const updateCategorySchema = z.object({
    name: z.string().min(2).max(100).optional(),
    slug: z.string().min(2).max(100).optional(),
    description: z.string().max(255).optional(),
    imageUrl: z.string().url().optional().nullable(),
    showTop: z.boolean().optional(),
    sortOrder: z.number().int().optional(),
});

export type TCreateCategory = z.infer<typeof createCategorySchema>;
export type TUpdateCategory = z.infer<typeof updateCategorySchema>;