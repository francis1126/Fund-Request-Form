import {
  createDocument,
  getDocumentsByFundRequestId,
  deleteDocument,
} from './file.repository';

export const uploadDocumentService = async (data: {
  fundRequestId: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
}) => {
  return await createDocument(data);
};

export const getDocumentsByFundRequestIdService = async (
  fundRequestId: string
) => {
  return await getDocumentsByFundRequestId(fundRequestId);
};

export const deleteDocumentService = async (id: string) => {
  await deleteDocument(id);
  return { message: 'Document deleted successfully' };
};
