import type { CreateUserInput } from "./users.validation";
import {
  insertUser,
  removeUserById,
  selectUserById,
} from "./users.repository";

export class UserConflictError extends Error {
  constructor() {
    super("A user with this email or phone already exists");
    this.name = "UserConflictError";
  }
}

function toPublicUser(user: {
  id: string;
  name: string;
  addressId: string;
  email: string | null;
  phone: string;
  role: "customer" | "admin" | "super_admin";
  createdAt: Date;
}) {
  return {
    id: user.id,
    name: user.name,
    addressId: user.addressId,
    email: user.email,
    phone: user.phone,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export async function createUser(input: CreateUserInput) {
  try {
    const user = await insertUser({
      ...input,
      password: await Bun.password.hash(input.password),
    });

    if (!user) {
      throw new Error("User insert did not return a created record");
    }

    return toPublicUser(user);
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      throw new UserConflictError();
    }

    throw error;
  }
}

export async function getUserById(id: string) {
  const user = await selectUserById(id);
  return user ? toPublicUser(user) : null;
}

export function deleteUserById(id: string) {
  return removeUserById(id);
}
