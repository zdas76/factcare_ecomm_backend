import { z } from "zod";

export const createHeroSchema = z.object({
  image: z.string().min(1).max(500),
  title: z.string().min(1).max(255),
  shortDescription: z.string().min(1),
  highlightText: z.string().min(1).max(255),
  isPublished: z.boolean().optional(),
});

export const updateHeroSchema = createHeroSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export const heroIdSchema = z.coerce.number().int().positive();

export type CreateHeroInput = z.infer<typeof createHeroSchema>;
export type UpdateHeroInput = z.infer<typeof updateHeroSchema>;
