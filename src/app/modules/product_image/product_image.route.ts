import { Hono } from "hono";
import { productImageController } from "./product_image.controller";
import { UploadProductImage } from "../../Ultis/UploadImage";
import type { ProductImageUploadEnv } from "../../Ultis/UploadImage";
import { sValidator } from "@hono/standard-validator";
import { createProductImageFormSchema } from "./product_image.validation";

const route = new Hono<ProductImageUploadEnv>();

route.post(
  "/",
  UploadProductImage,
  sValidator("form", createProductImageFormSchema),
  async (c) => {
    return productImageController.createProductImage(c);
  },
);
route.get("/", productImageController.getAllProductImages);
route.get("/:id", productImageController.getProductImageById);
route.patch("/:id", productImageController.updateProductImage);
route.delete("/:id", productImageController.deleteProductImage);

export const productImageRoute = route;
