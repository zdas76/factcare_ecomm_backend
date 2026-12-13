import { Hono } from "hono";
import { productController } from "./product.controller";


const productRoutes = new Hono();

// GET /products
productRoutes.get("/", productController.getAllProducts);

// POST /products
productRoutes.post("/", productController.createProduct);


// GET /products/:id
// productRoutes.get("/:id", productController.getProductById);

// PATCH /products/:id
// productRoutes.patch("/:id", productController.updateProduct);

// DELETE /products/:id
// productRoutes.delete(
//   "/:id", productController.deleteProduct,
// );

export default productRoutes;
