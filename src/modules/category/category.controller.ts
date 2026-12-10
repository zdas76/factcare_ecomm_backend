import { Handler } from "hono";
import { categoryService } from "./category.service";
import { sendResponse } from "../../helper/sendResponse";

// Create Category
const createCategory: Handler = async (c) => {
    const body = await c.req.json();
    const category = await categoryService.createCategory(body);
    return c.json(
        {
            success: true,
            message: "Category created successfully",
            data: category,
        },
        201,
    );
};
const getAllCategories: Handler = async (c) => {
    const categories = await categoryService.getAllCategories();
    return c.json(
        {
            success: true,
            message: "Categories fetched successfully",
            data: categories,
        },
        200,
    );
};
const getCategoryById: Handler = async (c) => {
    const { id } = c.req.param();
    const category = await categoryService.getCategoryById(Number(id));
    return sendResponse(c, "Category fetched successfully", category);
};
const updateCategory: Handler = async (c) => {
    const { id } = c.req.param();
    const body = await c.req.json();
    const category = await categoryService.updateCategory(Number(id), body);
    return sendResponse(c, "Category updated successfully", category);
};
const deleteCategory: Handler = async (c) => {
    const { id } = c.req.param();
    const category = await categoryService.deleteCategory(Number(id));
    return sendResponse(c, "Category deleted successfully", category);
}

export const categoryController = {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
}