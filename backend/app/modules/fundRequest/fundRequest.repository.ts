import prisma from '../../configuration/database.config';
import { CreateFundRequestInput, UpdateFundRequestInput } from './fundRequest.types';

export const getAllFundRequests = async () => {
  return await prisma.fundRequest.findMany({
    include: {
      items: true,
      documents: true,
      approvals: true,
      user: {
        select: {
          id: true,
          email: true,
          name: true,
          designation: true,
          department: true,
          role: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
};

export const getFundRequestById = async (id: string) => {
  return await prisma.fundRequest.findUnique({
    where: { id },
    include: {
      items: true,
      documents: true,
      approvals: true,
      user: {
        select: {
          id: true,
          email: true,
          name: true,
          designation: true,
          department: true,
          role: true,
        },
      },
    },
  });
};

export const getFundRequestsByUserId = async (userId: string) => {
  return await prisma.fundRequest.findMany({
    where: { userId },
    include: {
      items: true,
      documents: true,
      approvals: true,
      user: {
        select: {
          id: true,
          email: true,
          name: true,
          designation: true,
          department: true,
          role: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
};

export const createFundRequest = async (data: CreateFundRequestInput) => {
  const { items, ...fundRequestData } = data;

  // Convert date string to Date object if it's a string
  const dateValue = typeof fundRequestData.date === 'string' 
    ? new Date(fundRequestData.date) 
    : fundRequestData.date;

  return await prisma.fundRequest.create({
    data: {
      ...fundRequestData,
      date: dateValue,
      items: {
        create: items,
      },
    },
    include: {
      items: true,
      documents: true,
      approvals: true,
      user: {
        select: {
          id: true,
          email: true,
          name: true,
          designation: true,
          department: true,
          role: true,
        },
      },
    },
  });
};

export const updateFundRequest = async (
  id: string,
  data: UpdateFundRequestInput
) => {
  const { items, ...fundRequestData } = data;

  // Convert date string to Date object if it's a string
  const dateValue = fundRequestData.date && typeof fundRequestData.date === 'string' 
    ? new Date(fundRequestData.date) 
    : fundRequestData.date;

  if (items && items.length > 0) {
    await prisma.requestItem.deleteMany({
      where: { fundRequestId: id },
    });
  }

  return await prisma.fundRequest.update({
    where: { id },
    data: {
      ...fundRequestData,
      ...(dateValue && { date: dateValue }),
      ...(items && items.length > 0
        ? {
            items: {
              create: items,
            },
          }
        : {}),
    },
    include: {
      items: true,
      documents: true,
      approvals: true,
      user: {
        select: {
          id: true,
          email: true,
          name: true,
          designation: true,
          department: true,
          role: true,
        },
      },
    },
  });
};

export const deleteFundRequest = async (id: string) => {
  // Delete related items first
  await prisma.requestItem.deleteMany({
    where: { fundRequestId: id },
  });

  // Delete related documents
  await prisma.document.deleteMany({
    where: { fundRequestId: id },
  });

  // Delete related approvals
  await prisma.approval.deleteMany({
    where: { fundRequestId: id },
  });

  // Delete the fund request
  return await prisma.fundRequest.delete({
    where: { id },
  });
};

export const getFundRequestsByStatus = async (status: string) => {
  return await prisma.fundRequest.findMany({
    where: { status },
    include: {
      items: true,
      documents: true,
      approvals: true,
      user: {
        select: {
          id: true,
          email: true,
          name: true,
          designation: true,
          department: true,
          role: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
};
