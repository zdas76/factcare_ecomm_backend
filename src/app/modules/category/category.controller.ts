import { Context, Handler } from "hono";
import { parseBody } from "../../Ultis/parseBody";
import { categoryService } from "./category.service";
import { sendResponse } from "../../helper/sendResponse";
import {
  createCategorySchema,
  updateCategorySchema,
} from "./category.validation";

const CATEGORY_DIR = "./uploads/categories";

const parseCategoryBody = async (c: Context) => {
  const rawBody = await parseBody<Record<string, unknown>>(c, {
    uploadDir: CATEGORY_DIR,
    quality: 80,
  });

  const imageUrl = rawBody.imageUrl ?? rawBody.image;

  return {
    ...rawBody,
    ...(imageUrl !== undefined ? { imageUrl } : {}),
    ...(rawBody.showTop !== undefined
      ? {
          showTop:
            typeof rawBody.showTop === "string"
              ? rawBody.showTop === "true"
              : rawBody.showTop,
        }
      : {}),
    ...(rawBody.sortOrder !== undefined && rawBody.sortOrder !== ""
      ? { sortOrder: Number(rawBody.sortOrder) }
      : {}),
  };
};

// Create Category
const createCategory = async (c: Context) => {
  const body = createCategorySchema.parse(await parseCategoryBody(c));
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
  const body = updateCategorySchema.parse(await parseCategoryBody(c));
  const category = await categoryService.updateCategory(Number(id), body);
  return sendResponse(c, "Category updated successfully", category);
};
const deleteCategory: Handler = async (c) => {
  const { id } = c.req.param();
  const category = await categoryService.deleteCategory(Number(id));
  return sendResponse(c, "Category deleted successfully", category);
};

export const categoryController = {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
