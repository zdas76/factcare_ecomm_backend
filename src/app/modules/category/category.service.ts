import { deleteOldFile } from "../../Ultis/deleteOldFile";
import { categoryRepository } from "./category.repository";
import { TCreateCategory, TUpdateCategory } from "./category.validation";

const createCategory = async (categoryData: TCreateCategory): Promise<any> => {
    return await categoryRepository.createCategory(categoryData);
}
const getAllCategories = async () => {
    return await categoryRepository.getAllCategories();
}

const getCategoryById = async (id: number) => {
    return await categoryRepository.getCategoryById(id);
}
const updateCategory = async (id: number, categoryData: TUpdateCategory) => {
    const existingCategory = await categoryRepository.getCategoryById(id);
    const updatedCategory = await categoryRepository.updateCategory(id, categoryData);

    await deleteOldFile(existingCategory.imageUrl, categoryData.imageUrl);

    return updatedCategory;
}
const deleteCategory = async (id: number) => {
    return await categoryRepository.deleteCategory(id);
}
export const categoryService = {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
}