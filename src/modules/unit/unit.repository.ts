import { desc, eq, or } from "drizzle-orm";
import { db } from "../../db";
import { units } from "./unit.schema";
import { TCreateUnit, TUpdateUnit } from "./unit.validation";

const findUnitByName = async (name: string) => {
    const [result] = await db.select().from(units).where(eq(units.name, name));
    return result || null;
}

const createUnit = async (unitData: TCreateUnit) => {
    const existingUnit = await findUnitByName(unitData.name);
    if (existingUnit) {
        throw new Error("Unit already exists");
    }
    const [result] = await db.insert(units).values(unitData).returning();
    return result;
}

const getAllUnits = async () => {
    return await db.select().from(units).where(eq(units.isDeleted, "false")).orderBy(desc(units.createdAt));
}

const getUnitById = async (id: number) => {
    const [result] = await db.select().from(units).where(or(eq(units.id, id), eq(units.isDeleted, "false")));
    if (!result) {
        throw new Error("Unit not found");
    }
    return result;
}

const updateUnit = async (id: number, unitData: TUpdateUnit) => {
    await getUnitById(id);
    if (unitData.name) {
        const existingUnit = await findUnitByName(unitData.name);
        if (existingUnit && existingUnit.id !== id) {
            throw new Error("Unit already exists");
        }
    }
    const [result] = await db.update(units)
        .set({ ...unitData, updatedAt: new Date() })
        .where(eq(units.id, id))
        .returning();
    return result;
}

const deleteUnit = async (id: number) => {
    await getUnitById(id);
    const [result] = await db.delete(units).where(eq(units.id, id)).returning();
    return result;
}

export const unitRepository = {
    createUnit,
    getAllUnits,
    getUnitById,
    updateUnit,
    deleteUnit,
};