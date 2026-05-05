import { Request, Response } from 'express';
import {
  getAllUsersService,
  getUserByIdService,
  updateUserService,
  deleteUserService,
} from './user.service';
import { UpdateUserInput } from './user.types';

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await getAllUsersService();

    const response = {
      success: true,
      message: 'Users retrieved successfully',
      data: { users },
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to retrieve users',
    };
    res.status(500).json(response);
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await getUserByIdService(id as string);

    const response = {
      success: true,
      message: 'User retrieved successfully',
      data: { user },
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to retrieve user',
    };
    res.status(404).json(response);
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data: UpdateUserInput = req.body;
    const user = await updateUserService(id as string, data);

    const response = {
      success: true,
      message: 'User updated successfully',
      data: { user },
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to update user',
    };
    res.status(400).json(response);
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteUserService(id as string);

    const response = {
      success: true,
      message: 'User deleted successfully',
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to delete user',
    };
    res.status(400).json(response);
  }
};
