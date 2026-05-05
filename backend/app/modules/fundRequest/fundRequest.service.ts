import {
  getAllFundRequests,
  getFundRequestById,
  getFundRequestsByUserId,
  createFundRequest,
  updateFundRequest,
  deleteFundRequest,
  getFundRequestsByStatus,
} from './fundRequest.repository';
import {
  CreateFundRequestInput,
  UpdateFundRequestInput,
} from './fundRequest.types';
import {
  sendSubmissionNotification,
  sendStatusChangeNotification,
} from '../../helper/email.helper';

export const getAllFundRequestsService = async () => {
  return await getAllFundRequests();
};

export const getFundRequestByIdService = async (id: string) => {
  const fundRequest = await getFundRequestById(id);
  if (!fundRequest) {
    throw new Error('Fund request not found');
  }
  return fundRequest;
};

export const getFundRequestsByUserIdService = async (userId: string) => {
  return await getFundRequestsByUserId(userId);
};

export const createFundRequestService = async (data: CreateFundRequestInput) => {
  const fundRequest = await createFundRequest(data);

  // Send email notification to approvers
  // In a real implementation, you would fetch approver emails from the database
  // await sendSubmissionNotification('approver@example.com', data.requestedBy, data.prfNo);

  return fundRequest;
};

export const updateFundRequestService = async (
  id: string,
  data: UpdateFundRequestInput
) => {
  const existingRequest = await getFundRequestById(id);
  if (!existingRequest) {
    throw new Error('Fund request not found');
  }

  const updatedRequest = await updateFundRequest(id, data);

  // Send email notification if status changed
  if (data.status && data.status !== existingRequest.status) {
    // await sendStatusChangeNotification(existingRequest.user.email, existingRequest.prfNo, data.status);
  }

  return updatedRequest;
};

export const deleteFundRequestService = async (id: string) => {
  const existingRequest = await getFundRequestById(id);
  if (!existingRequest) {
    throw new Error('Fund request not found');
  }

  await deleteFundRequest(id);
  return { message: 'Fund request deleted successfully' };
};

export const getFundRequestsByStatusService = async (status: string) => {
  return await getFundRequestsByStatus(status);
};
