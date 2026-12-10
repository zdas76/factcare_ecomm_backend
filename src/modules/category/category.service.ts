import { categoryRepository } from "./category.repository";
import { TCreateCategory } from "./category.validation";

const createCategory = async (categoryData: TCreateCategory): Promise<any> => {
    return await categoryRepository.createCategory(categoryData);
}
const getAllCategories = async () => {
    return await categoryRepository.getAllCategories();
}

const getCategoryById = async (id: number) => {
    return await categoryRepository.getCategoryById(id);
}
const updateCategory = async (id: number, categoryData: Partial<TCreateCategory>) => {
    return await categoryRepository.updateCategory(id, categoryData);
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