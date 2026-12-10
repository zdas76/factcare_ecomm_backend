import { and, asc, eq } from "drizzle-orm";
import { HTTPException } from "hono/http-exception";
import { db } from "../../db";
import { categories } from "../category/category.schema";
import { subCategories } from "./subCategor.schema";
import { TCreateSubCategory, TUpdateSubCategory } from "./subCategor.validation";

const ensureParentCategoryExists = async (parentId: number) => {
    const [parent] = await db.select({ id: categories.id }).from(categories).where(
        and(eq(categories.id, parentId), eq(categories.isDeleted, false)),
    );
    if (!parent) {
        throw new HTTPException(404, { message: "Parent category not found" });
    }
}

const getSubCategoryById = async (id: number) => {
    const [result] = await db.select().from(subCategories).where(
        and(eq(subCategories.id, id), eq(subCategories.isDeleted, false)),
    );
    if (!result) {
        throw new HTTPException(404, { message: "Subcategory not found" });
    }
    return result;
}

const createSubCategory = async (subCategoryData: TCreateSubCategory) => {
    console.log("Creating subcategory with data:", subCategoryData);
    await ensureParentCategoryExists(subCategoryData.parentId);
    const [result] = await db.insert(subCategories).values(subCategoryData).returning();
    return result;
}

const getAllSubCategories = async () => {
    return await db.select().from(subCategories)
        .where(eq(subCategories.isDeleted, false))
        .orderBy(asc(subCategories.sortOrder), asc(subCategories.id));
}

const updateSubCategory = async (id: number, subCategoryData: TUpdateSubCategory) => {
    await getSubCategoryById(id);
    if (subCategoryData.parentId !== undefined) {
        await ensureParentCategoryExists(subCategoryData.parentId);
    }
    const [result] = await db.update(subCategories)
        .set(subCategoryData)
        .where(eq(subCategories.id, id))
        .returning();
    return result;
}

const deleteSubCategory = async (id: number) => {
    await getSubCategoryById(id);
    const [result] = await db.update(subCategories)
        .set({ isDeleted: true })
        .where(eq(subCategories.id, id))
        .returning();
    return result;
}

export const subCategoryRepository = {
    createSubCategory,
    getAllSubCategories,
    getSubCategoryById,
    updateSubCategory,
    deleteSubCategory,
};