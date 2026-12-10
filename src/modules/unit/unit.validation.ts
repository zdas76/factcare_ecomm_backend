import { z } from "zod";

export const createUnitSchema = z.object({
    name: z.string().min(2).max(100),
    isDeleted: z.string().optional().default("false")
});

export const updateUnitSchema = z.object({
    name: z.string().min(2).max(100).optional(),
    isDeleted: z.string().optional().default("false")
});

export type TCreateUnit = z.infer<typeof createUnitSchema>;
export type TUpdateUnit = z.infer<typeof updateUnitSchema>;