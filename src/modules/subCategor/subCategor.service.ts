import { subCategoryRepository } from "./subCategor.repository";
import { TCreateSubCategory, TUpdateSubCategory } from "./subCategor.validation";

const createSubCategory = async (subCategoryData: TCreateSubCategory) => {
    return await subCategoryRepository.createSubCategory(subCategoryData);
}

const getAllSubCategories = async () => {
    return await subCategoryRepository.getAllSubCategories();
}

const getSubCategoryById = async (id: number) => {
    return await subCategoryRepository.getSubCategoryById(id);
}

const updateSubCategory = async (id: number, subCategoryData: TUpdateSubCategory) => {
    return await subCategoryRepository.updateSubCategory(id, subCategoryData);
}

const deleteSubCategory = async (id: number) => {
    return await subCategoryRepository.deleteSubCategory(id);
}

export const subCategoryService = {
    createSubCategory,
    getAllSubCategories,
    getSubCategoryById,
    updateSubCategory,
    deleteSubCategory,
};