import { Request, Response } from 'express';
import {
  getAllFundRequestsService,
  getFundRequestByIdService,
  getFundRequestsByUserIdService,
  createFundRequestService,
  updateFundRequestService,
  deleteFundRequestService,
  getFundRequestsByStatusService,
} from './fundRequest.service';
import { CreateFundRequestInput, UpdateFundRequestInput } from './fundRequest.types';

export const getAllFundRequests = async (req: Request, res: Response) => {
  try {
    const fundRequests = await getAllFundRequestsService();

    const response = {
      success: true,
      message: 'Fund requests retrieved successfully',
      data: { fundRequests },
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to retrieve fund requests',
    };
    res.status(500).json(response);
  }
};

export const getFundRequestById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const fundRequest = await getFundRequestByIdService(id as string);

    const response = {
      success: true,
      message: 'Fund request retrieved successfully',
      data: { fundRequest },
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to retrieve fund request',
    };
    res.status(404).json(response);
  }
};

export const getMyFundRequests = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const fundRequests = await getFundRequestsByUserIdService(userId);

    const response = {
      success: true,
      message: 'My fund requests retrieved successfully',
      data: { fundRequests },
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to retrieve fund requests',
    };
    res.status(500).json(response);
  }
};

export const createFundRequest = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const data: CreateFundRequestInput = { ...req.body, userId };
    const fundRequest = await createFundRequestService(data);

    const response = {
      success: true,
      message: 'Fund request created successfully',
      data: { fundRequest },
    };

    res.status(201).json(response);
  } catch (error) {
    const response = {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to create fund request',
    };
    res.status(400).json(response);
  }
};

export const updateFundRequest = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data: UpdateFundRequestInput = req.body;
    const fundRequest = await updateFundRequestService(id as string, data);

    const response = {
      success: true,
      message: 'Fund request updated successfully',
      data: { fundRequest },
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to update fund request',
    };
    res.status(400).json(response);
  }
};

export const deleteFundRequest = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteFundRequestService(id as string);

    const response = {
      success: true,
      message: 'Fund request deleted successfully',
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to delete fund request',
    };
    res.status(400).json(response);
  }
};

export const getFundRequestsByStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.params;
    const fundRequests = await getFundRequestsByStatusService(status as string);

    const response = {
      success: true,
      message: 'Fund requests retrieved successfully',
      data: { fundRequests },
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to retrieve fund requests',
    };
    res.status(500).json(response);
  }
};
