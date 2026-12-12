import { desc, eq } from "drizzle-orm";
import { db } from "../../db";
import { users } from "./users.schema";
import { UserResponse } from "./users.validation";

const FindUserByEmail = async (email: string) => {
  const user = await db.query.users.findFirst({
    where: (user) => eq(user.email, email),
  });
  return user ?? null;
};

const CreateUser = async (userData: any) => {
  const [result] = await db.insert(users).values(userData).returning();
  return result;
};

const GetAllUsers = async () => {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.isDeleted, false))
    .orderBy(desc(users.createdAt));
  return result;
};

const GetUserById = async (id: string) => {
  const [result] = await db.select().from(users).where(eq(users.id, id));
  return result || null;
};

const UpdateUser = async (id: string, userData: any) => {
  const [result] = await db
    .update(users)
    .set(userData)
    .where(eq(users.id, id))
    .returning();
  return result;
};

const DeleteUser = async (id: string) => {
  const [result] = await db
    .update(users)
    .set({ isDeleted: true })
    .where(eq(users.id, id))
    .returning();
  return result;
};

export const UserRepository = {
  FindUserByEmail,
  CreateUser,
  GetAllUsers,
  GetUserById,
  UpdateUser,
  DeleteUser,
};
