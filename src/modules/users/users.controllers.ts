import type { Context } from "hono";
import { z } from "zod";

import {
  createUser, deleteUserById, getUserById, UserConflictError,
} from "./users.service";
import { createUserSchema } from "./users.validation";
import { getAllUsers } from "./users.repository";

const userIdSchema = z.string().uuid();

export async function createUserController(c: Context) {
  let body: unknown;

  try {
    body = await c.req.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      return c.json(
        { success: false, message: "Invalid JSON request body" },
        400,
      );
    }
    throw error;
  }

  const parsed = createUserSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      {
        success: false,
        message: "Invalid user data",
        errors: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      400,
    );
  }

  try {
    const user = await createUser(parsed.data);
    return c.json({ success: true, data: user }, 201);
  } catch (error) {
    if (error instanceof UserConflictError) {
      return c.json({ success: false, message: error.message }, 409);
    }
    throw error;
  }
}

export async function getAllUserController(c: Context) {
  const result = await getAllUsers();
  return c.json({ success: true, data: result });
}



export async function getUserByIdController(c: Context) {
  const id = userIdSchema.safeParse(c.req.param("id"));
  if (!id.success) {
    return c.json({ success: false, message: "Invalid user id" }, 400);
  }

  const user = await getUserById(id.data);
  if (!user) {
    return c.json({ success: false, message: "User not found" }, 404);
  }

  return c.json({ success: true, data: user });
}

export async function deleteUserByIdController(c: Context) {
  const id = userIdSchema.safeParse(c.req.param("id"));
  if (!id.success) {
    return c.json({ success: false, message: "Invalid user id" }, 400);
  }

  const deleted = await deleteUserById(id.data);
  if (!deleted) {
    return c.json({ success: false, message: "User not found" }, 404);
  }

  return c.body(null, 204);
}
