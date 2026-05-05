import { getAllUsers, getUserById, updateUser, deleteUser } from './user.repository';
import { UpdateUserInput } from './user.types';

export const getAllUsersService = async () => {
  return await getAllUsers();
};

export const getUserByIdService = async (id: string) => {
  const user = await getUserById(id);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};

export const updateUserService = async (id: string, data: UpdateUserInput) => {
  const user = await getUserById(id);
  if (!user) {
    throw new Error('User not found');
  }
  return await updateUser(id, data);
};

export const deleteUserService = async (id: string) => {
  const user = await getUserById(id);
  if (!user) {
    throw new Error('User not found');
  }
  await deleteUser(id);
  return { message: 'User deleted successfully' };
};
