import { Hono } from "hono";
import { subCategoryController } from "./subCategor.controller";

const route = new Hono();

route.post("/", subCategoryController.createSubCategory);
route.get("/", subCategoryController.getAllSubCategories);
route.get("/:id", subCategoryController.getSubCategoryById);
route.patch("/:id", subCategoryController.updateSubCategory);
route.delete("/:id", subCategoryController.deleteSubCategory);

export const subCategoryRoute = route;