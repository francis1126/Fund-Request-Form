import { Request, Response } from 'express';
import { registerService, loginService, getProfileService } from './auth.service';
import { RegisterInput, LoginInput, AuthResponse } from './auth.types';

export const register = async (req: Request, res: Response) => {
  try {
    const data: RegisterInput = req.body;
    const result = await registerService(data);

    const response: AuthResponse = {
      success: true,
      message: 'User registered successfully',
      data: result,
    };

    res.status(201).json(response);
  } catch (error) {
    const response: AuthResponse = {
      success: false,
      message: error instanceof Error ? error.message : 'Registration failed',
    };
    res.status(400).json(response);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data: LoginInput = req.body;
    const result = await loginService(data);

    const response: AuthResponse = {
      success: true,
      message: 'Login successful',
      data: result,
    };

    res.status(200).json(response);
  } catch (error) {
    const response: AuthResponse = {
      success: false,
      message: error instanceof Error ? error.message : 'Login failed',
    };
    res.status(401).json(response);
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const user = await getProfileService(userId);

    const response = {
      success: true,
      message: 'Profile retrieved successfully',
      data: { user },
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to retrieve profile',
    };
    res.status(404).json(response);
  }
};
