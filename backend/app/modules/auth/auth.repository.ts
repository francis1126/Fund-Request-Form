import prisma from '../../configuration/database.config';
import { RegisterInput } from './auth.types';

export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

export const findUserById = async (id: string) => {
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

export const createUser = async (data: RegisterInput) => {
  return await prisma.user.create({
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
