import { UserRepository } from "./users.repository";
import bcrypt from "bcrypt";

const createUser = async (userData: any) => {
  const existingUser = await UserRepository.FindUserByEmail(userData.email);

  console.log("Received User Data:", existingUser);

  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  const hashedPassword = await bcrypt.hash(userData.password, 10);
  const newUser = { ...userData, password: hashedPassword };

  const createdUser = await UserRepository.CreateUser(newUser);

  return createdUser;
};

const getAllUsers = async () => {
  return await UserRepository.GetAllUsers();
};

const getUsersById = async (id: string) => {
  return await UserRepository.GetUserById(id);
};

const updateUser = async (id: string, userData: any) => {
  return await UserRepository.UpdateUser(id, userData);
};

const deleteUser = async (id: string) => {
  return await UserRepository.DeleteUser(id);
};

export const UserService = {
  createUser,
  getAllUsers,
  getUsersById,
  updateUser,
  deleteUser,
};
