import { Handler } from "hono";
import { subCategoryService } from "./subCategor.service";
import { sendResponse } from "../../helper/sendResponse";

const createSubCategory: Handler = async (c) => {
    const body = await c.req.json();
    const subCategory = await subCategoryService.createSubCategory(body);
    return c.json({
        success: true,
        message: "Subcategory created successfully",
        data: subCategory,
    }, 201);
};

const getAllSubCategories: Handler = async (c) => {
    const subCategories = await subCategoryService.getAllSubCategories();
    return c.json({
        success: true,
        message: "Subcategories fetched successfully",
        data: subCategories,
    }, 200);
};

const getSubCategoryById: Handler = async (c) => {
    const { id } = c.req.param();
    const subCategory = await subCategoryService.getSubCategoryById(Number(id));
    return sendResponse(c, "Subcategory fetched successfully", subCategory);
};

const updateSubCategory: Handler = async (c) => {
    const { id } = c.req.param();
    const body = await c.req.json();
    const subCategory = await subCategoryService.updateSubCategory(Number(id), body);
    return sendResponse(c, "Subcategory updated successfully", subCategory);
};

const deleteSubCategory: Handler = async (c) => {
    const { id } = c.req.param();
    const subCategory = await subCategoryService.deleteSubCategory(Number(id));
    return sendResponse(c, "Subcategory deleted successfully", subCategory);
};

export const subCategoryController = {
    createSubCategory,
    getAllSubCategories,
    getSubCategoryById,
    updateSubCategory,
    deleteSubCategory,
};