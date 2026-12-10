import { z } from "zod";

export const userRoleEnum = z.enum(["admin", "super_admin"]);
// Create User
export const createUserSchema = z.object({
  name: z.string().min(2).max(100),
  address: z.string().max(255),
  email: z.string().email().optional(),
  phone: z.string().min(6).max(15),
  password: z.string().min(8),
  // refresh_token: z.string().optional(),
  role: z.literal("admin").default("admin"),
  isDeleted: z.boolean().default(false),
});

// Update User
export const updateUserSchema = createUserSchema
  .omit({ password: true, role: true })
  .partial();

// Login
export const loginUserSchema = z.object({
  phone: z.string().min(6).max(15),
  password: z.string().min(8),
});

// Public response
export const userResponseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  addressId: z.string().uuid(),
  email: z.string().email().nullable(),
  phone: z.string(),
  role: userRoleEnum,
  createdAt: z.date(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type LoginUserInput = z.infer<typeof loginUserSchema>;
export type UserResponse = z.infer<typeof userResponseSchema>;
