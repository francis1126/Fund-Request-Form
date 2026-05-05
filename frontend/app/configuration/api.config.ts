export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGIN: `${API_BASE_URL}/auth/login`,
    PROFILE: `${API_BASE_URL}/auth/profile`,
  },
  USERS: {
    ALL: `${API_BASE_URL}/users`,
    BY_ID: (id: string) => `${API_BASE_URL}/users/${id}`,
  },
  FUND_REQUESTS: {
    ALL: `${API_BASE_URL}/fund-requests`,
    MY: `${API_BASE_URL}/fund-requests/my`,
    BY_ID: (id: string) => `${API_BASE_URL}/fund-requests/${id}`,
    BY_STATUS: (status: string) => `${API_BASE_URL}/fund-requests/status/${status}`,
  },
  FILES: {
    UPLOAD: `${API_BASE_URL}/files`,
    BY_FUND_REQUEST: (id: string) => `${API_BASE_URL}/files/fund-request/${id}`,
    DELETE: (id: string) => `${API_BASE_URL}/files/${id}`,
  },
};
