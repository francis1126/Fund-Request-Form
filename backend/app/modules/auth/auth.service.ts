import { hashPassword, comparePassword } from '../../helper/password.helper';
import { generateToken, JwtPayload } from '../../helper/jwt.helper';
import {
  findUserByEmail,
  findUserById,
  createUser,
} from './auth.repository';
import { RegisterInput, LoginInput } from './auth.types';

export const registerService = async (data: RegisterInput) => {
  const existingUser = await findUserByEmail(data.email);
  if (existingUser) {
    throw new Error('User already exists with this email');
  }

  const hashedPassword = await hashPassword(data.password);
  const user = await createUser({
    ...data,
    password: hashedPassword,
    role: data.role || 'requester',
  });

  const payload: JwtPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
  };
  const token = generateToken(payload);

  return {
    token,
    user,
  };
};

export const loginService = async (data: LoginInput) => {
  const user = await findUserByEmail(data.email);
  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isPasswordValid = await comparePassword(data.password, user.password);
  if (!isPasswordValid) {
    throw new Error('Invalid email or password');
  }

  const payload: JwtPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
  };
  const token = generateToken(payload);

  const userWithoutPassword = await findUserById(user.id);
  if (!userWithoutPassword) {
    throw new Error('User not found');
  }

  return {
    token,
    user: userWithoutPassword,
  };
};

export const getProfileService = async (userId: string) => {
  const user = await findUserById(userId);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};
