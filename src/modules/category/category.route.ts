import { Hono } from "hono";
import { categoryController } from "./category.controller";

const route = new Hono();

route.post("/", categoryController.createCategory);
route.get("/", categoryController.getAllCategories);
route.get("/:id", categoryController.getCategoryById);
route.patch("/:id", categoryController.updateCategory);
route.delete("/:id", categoryController.deleteCategory);

export const categoryRoute = route;