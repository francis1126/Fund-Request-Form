export interface User {
  id: string;
  email: string;
  name: string;
  designation: string;
  department: string;
  role: string;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
    user: User;
  };
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  name: string;
  designation: string;
  department: string;
  role?: string;
}
