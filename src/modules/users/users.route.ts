import { Hono } from "hono";

import {
  createUserController,
  deleteUserByIdController,
  getAllUserController,
  getUserByIdController,
} from "./users.controllers";

const route = new Hono();

route.post("/", createUserController);
route.get("/", getAllUserController);
route.get("/:id", getUserByIdController);
route.delete("/:id", deleteUserByIdController);

export const UserRoute = route;
