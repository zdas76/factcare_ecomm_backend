import { Hono } from "hono";
import { UserController } from "./users.controllers";

const UserRoute = new Hono()
  .post("/", UserController.createUser)
  .get("/", UserController.getAllUserController)
  .get("/:id", UserController.getUsersByIdController)
  .put("/:id", UserController.updateUser)
  .delete("/:id", UserController.deleteUser);

export default UserRoute;
