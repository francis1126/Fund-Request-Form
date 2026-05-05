import { Request, Response } from 'express';
import {
  uploadDocumentService,
  getDocumentsByFundRequestIdService,
  deleteDocumentService,
} from './file.service';

export const uploadDocument = async (req: Request, res: Response) => {
  try {
    const { fundRequestId } = req.body;
    const file = (req as any).file;

    if (!file) {
      throw new Error('No file uploaded');
    }

    const document = await uploadDocumentService({
      fundRequestId,
      filename: file.filename,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
    });

    const response = {
      success: true,
      message: 'Document uploaded successfully',
      data: { document },
    };

    res.status(201).json(response);
  } catch (error) {
    const response = {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to upload document',
    };
    res.status(400).json(response);
  }
};

export const getDocumentsByFundRequestId = async (
  req: Request,
  res: Response
) => {
  try {
    const { fundRequestId } = req.params;
    const documents = await getDocumentsByFundRequestIdService(
      fundRequestId as string
    );

    const response = {
      success: true,
      message: 'Documents retrieved successfully',
      data: { documents },
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to retrieve documents',
    };
    res.status(500).json(response);
  }
};

export const deleteDocument = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteDocumentService(id as string);

    const response = {
      success: true,
      message: 'Document deleted successfully',
    };

    res.status(200).json(response);
  } catch (error) {
    const response = {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to delete document',
    };
    res.status(400).json(response);
  }
};
