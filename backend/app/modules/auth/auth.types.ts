export interface RegisterInput {
  email: string;
  password: string;
  name: string;
  designation: string;
  department: string;
  role?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
    user: {
      id: string;
      email: string;
      name: string;
      designation: string;
      department: string;
      role: string;
      createdAt: Date;
    } | null;
  };
}
