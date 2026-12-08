import { Hono } from "hono";

import {
  createUserController,
  deleteUserByIdController,
  getAllUserController,
  getUserByIdController,
} from "./users.controllers";

const userRoutes = new Hono();

userRoutes.post("/", createUserController);
userRoutes.get("/", getAllUserController);
userRoutes.get("/:id", getUserByIdController);
userRoutes.delete("/:id", deleteUserByIdController);

export default userRoutes;
