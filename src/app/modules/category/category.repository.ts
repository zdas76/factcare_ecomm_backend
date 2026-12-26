import { desc, eq, or } from "drizzle-orm";
import { db } from "../../db";
import { categories } from "./category.schema";
import { TCreateCategory, TUpdateCategory } from "./category.validation";

const findCategoryByNameAndSlug = async (name: string, slug: string) => {
    const [result] = await db.select().from(categories).where(
        or(
            eq(categories.name, name),
            eq(categories.slug, slug)
        )
    );
    return result || null;
}

const createCategory = async (categoryData: TCreateCategory) => {
    const isCategoryExists = await findCategoryByNameAndSlug(categoryData.name, categoryData.slug);
    if (isCategoryExists) {
        throw new Error("Category already exists");
    }
    const [result] = await db.insert(categories).values(categoryData).returning();
    return result;
}
const getAllCategories = async () => {
    const result = await db.select().from(categories).where(eq(categories.isDeleted, false)).orderBy(desc(categories.createdAt));
    return result;
}

const getCategoryById = async (id: number) => {
    const [result] = await db.select().from(categories).where(
        or(
            eq(categories.id, id),
            eq(categories.isDeleted, false)
        )
    );
    if (!result) {
        throw new Error("Category not found");
    }
    return result;
}

const updateCategory = async (id: number, categoryData: TUpdateCategory) => {
    await getCategoryById(id);
    const [result] = await db.update(categories).set(categoryData).where(eq(categories.id, id)).returning();
    return result;
}
const deleteCategory = async (id: number) => {
    await getCategoryById(id);
    const [result] = await db.update(categories).set({ isDeleted: true }).where(eq(categories.id, id)).returning();
    return result;
}

export const categoryRepository = {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
}