import { Handler } from "hono";
import { UserService } from "./users.service";

// Create user
const createUser: Handler = async (c) => {
  const body = await c.req.json();

  const user = await UserService.createUser(body);

  return c.json(
    {
      success: true,
      message: "User created successfully",
      data: user,
    },
    201,
  );
};

const getAllUserController: Handler = async (c) => {
  const users = await UserService.getAllUsers();
  return c.json(
    {
      success: true,
      message: "Users fetched successfully",
      data: users,
    },
    200,
  );
};

const getUsersByIdController: Handler = async (c) => {
  const id = c.req.param("id");

  const user = await UserService.getUsersById(id!);
  return c.json(
    {
      success: true,
      message: "User fetched successfully",
      data: user,
    },
    200,
  );
};

const updateUser: Handler = async (c) => {
  const id = c.req.param("id");
  const userData = await c.req.json();

  await UserService.updateUser(id!, userData);

  return c.json(
    {
      success: true,
      message: "User updated successfully",
    },
    200,
  );
};

const deleteUser: Handler = async (c) => {
  const id = c.req.param("id");

  await UserService.deleteUser(id!);

  return c.json(
    {
      success: true,
      message: "User deleted successfully",
    },
    200,
  );
};

export const UserController = {
  createUser,
  getAllUserController,
  getUsersByIdController,
  updateUser,
  deleteUser,
};
