import { eq } from "drizzle-orm";

import { db } from "../../db";
import { users, type NewUser } from "./users.schema";

export async function insertUser(user: NewUser) {
  const [createdUser] = await db.insert(users).values(user).returning();
  return createdUser;
}
export async function getAllUsers() {
  const allUsers = await db.select().from(users);
  return allUsers;
}

export async function selectUserById(id: string) {
  const [user] = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return user;
}

export async function removeUserById(id: string): Promise<boolean> {
  const deletedUsers = await db
    .delete(users)
    .where(eq(users.id, id))
    .returning({ id: users.id });

  return deletedUsers.length > 0;
}
