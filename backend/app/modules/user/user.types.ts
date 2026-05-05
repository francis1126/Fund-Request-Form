export interface UpdateUserInput {
  name?: string;
  designation?: string;
  department?: string;
}

export interface UserResponse {
  success: boolean;
  message: string;
  data?: any;
}
