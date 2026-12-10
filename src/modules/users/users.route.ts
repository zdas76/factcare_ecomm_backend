import { Hono } from "hono";
import { UserController } from "./users.controllers";
const route = new Hono();

route.post("/", UserController.createUser);

route.get("/", UserController.getAllUserController);

route.get("/:id", UserController.getUsersByIdController);

route.patch("/:id", UserController.updateUser);

route.delete("/:id", UserController.deleteUser);

export const UserRoute = route;
