import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/db.js";
import { User } from "../entities/User.js";

const userRepo = AppDataSource.getRepository(User);

const createUser = async (data) => {
  // password hash
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = userRepo.create({
    ...data,
    password: hashedPassword,
  });

  return await userRepo.save(user);
};

const findByEmail = async (email) => {
  return await userRepo.findOne({ where: { email } });
};

const getUsers = async () => {
  return await userRepo.find();
};

const getUserById = async (id) => {
  return await userRepo.findOne({ where: { id: parseInt(id) } });
};

const updateUser = async (id, data) => {
  // Hash password if provided
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }

  await userRepo.update(id, data);
  return await userRepo.findOne({ where: { id: parseInt(id) } });
};

const deleteUser = async (id) => {
  return await userRepo.delete(id);
};

const toggleUserStatus = async (id) => {
  const user = await userRepo.findOne({ where: { id: parseInt(id) } });
  if (!user) return null;

  await userRepo.update(id, { isActive: !user.isActive });
  return await userRepo.findOne({ where: { id: parseInt(id) } });
};

export default {
  createUser,
  findByEmail,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  toggleUserStatus,
};
