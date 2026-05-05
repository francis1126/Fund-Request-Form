import prisma from '../../configuration/database.config';
import { UpdateUserInput } from './user.types';

export const getAllUsers = async () => {
  return await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      designation: true,
      department: true,
      role: true,
      createdAt: true,
    },
  });
};

export const getUserById = async (id: string) => {
  return await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      designation: true,
      department: true,
      role: true,
      createdAt: true,
    },
  });
};

export const updateUser = async (id: string, data: UpdateUserInput) => {
  return await prisma.user.update({
    where: { id },
    data,
    select: {
      id: true,
      email: true,
      name: true,
      designation: true,
      department: true,
      role: true,
      createdAt: true,
    },
  });
};

export const deleteUser = async (id: string) => {
  return await prisma.user.delete({
    where: { id },
  });
};
