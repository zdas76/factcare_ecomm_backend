import { Hono } from "hono";
import { categoryController } from "./category.controller";
import { categoryImage, UploadUserImage } from "../../Ultis/UploadImage";

const route = new Hono();

route.post("/", categoryImage, async (c) => {
    return categoryController.createCategory(c)
});
route.get("/", categoryController.getAllCategories);
route.get("/:id", categoryController.getCategoryById);
route.patch("/:id", categoryController.updateCategory);
route.delete("/:id", categoryController.deleteCategory);

export const categoryRoute = route;