import prisma from '../../configuration/database.config';

export const createDocument = async (data: {
  fundRequestId: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
}) => {
  return await prisma.document.create({
    data,
  });
};

export const getDocumentsByFundRequestId = async (fundRequestId: string) => {
  return await prisma.document.findMany({
    where: { fundRequestId },
  });
};

export const deleteDocument = async (id: string) => {
  return await prisma.document.delete({
    where: { id },
  });
};
