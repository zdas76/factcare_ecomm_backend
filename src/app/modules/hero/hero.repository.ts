import { and, desc, eq } from "drizzle-orm";
import { db } from "../../db";
import { heroes } from "./hero.schema";
import type { CreateHeroInput, UpdateHeroInput } from "./hero.validation";

const createHero = async (data: CreateHeroInput) => {
  const [hero] = await db.insert(heroes).values(data).returning();
  return hero;
};

const getAllHeroes = async () => {
  return db
    .select()
    .from(heroes)
    .where(eq(heroes.isDeleted, false))
    .orderBy(desc(heroes.createdAt));
};

const getHeroById = async (id: number) => {
  const [hero] = await db
    .select()
    .from(heroes)
    .where(and(eq(heroes.id, id), eq(heroes.isDeleted, false)))
    .limit(1);

  return hero ?? null;
};

const updateHero = async (id: number, data: UpdateHeroInput) => {
  const [hero] = await db
    .update(heroes)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(heroes.id, id), eq(heroes.isDeleted, false)))
    .returning();

  return hero ?? null;
};

const deleteHero = async (id: number) => {
  const [hero] = await db
    .update(heroes)
    .set({ isDeleted: true, updatedAt: new Date() })
    .where(and(eq(heroes.id, id), eq(heroes.isDeleted, false)))
    .returning();

  return hero ?? null;
};

export const heroRepository = {
  createHero,
  getAllHeroes,
  getHeroById,
  updateHero,
  deleteHero,
};
