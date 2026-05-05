import { API_ENDPOINTS } from '../configuration/api.config';
import {
  FundRequest,
  CreateFundRequestInput,
  UpdateFundRequestInput,
} from '../types/fundRequest.types';

export const fundRequestService = {
  async getAll(token: string): Promise<{ success: boolean; data?: { fundRequests: FundRequest[] }; message: string }> {
    const response = await fetch(API_ENDPOINTS.FUND_REQUESTS.ALL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },

  async getMyRequests(token: string): Promise<{ success: boolean; data?: { fundRequests: FundRequest[] }; message: string }> {
    const response = await fetch(API_ENDPOINTS.FUND_REQUESTS.MY, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },

  async getById(id: string, token: string): Promise<{ success: boolean; data?: { fundRequest: FundRequest }; message: string }> {
    const response = await fetch(API_ENDPOINTS.FUND_REQUESTS.BY_ID(id), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },

  async create(data: CreateFundRequestInput, token: string): Promise<{ success: boolean; data?: { fundRequest: FundRequest }; message: string }> {
    const response = await fetch(API_ENDPOINTS.FUND_REQUESTS.ALL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await response.json();
  },

  async update(id: string, data: UpdateFundRequestInput, token: string): Promise<{ success: boolean; data?: { fundRequest: FundRequest }; message: string }> {
    const response = await fetch(API_ENDPOINTS.FUND_REQUESTS.BY_ID(id), {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await response.json();
  },

  async delete(id: string, token: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(API_ENDPOINTS.FUND_REQUESTS.BY_ID(id), {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },

  async getByStatus(status: string, token: string): Promise<{ success: boolean; data?: { fundRequests: FundRequest[] }; message: string }> {
    const response = await fetch(API_ENDPOINTS.FUND_REQUESTS.BY_STATUS(status), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await response.json();
  },
};
