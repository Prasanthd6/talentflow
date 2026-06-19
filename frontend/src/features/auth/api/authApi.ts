import { apiClient } from '@/lib/axios';
import type {
  ApiResponse,
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  User,
  Organization,
} from '@/types/auth.types';

export const authApi = {
  register: (payload: RegisterPayload) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/register', payload),

  login: (payload: LoginPayload) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/login', payload),

  logout: () => apiClient.post<ApiResponse<{ message: string }>>('/auth/logout'),

  refresh: () =>
    apiClient.post<ApiResponse<{ user: User; tokens: { accessToken: string } }>>('/auth/refresh'),

  getMe: () =>
    apiClient.get<ApiResponse<{ user: User; organization: Organization | null }>>('/auth/me'),

  forgotPassword: (email: string) =>
    apiClient.post<ApiResponse<{ message: string }>>('/auth/forgot-password', { email }),

  resetPassword: (token: string, password: string) =>
    apiClient.post<ApiResponse<{ message: string }>>('/auth/reset-password', { token, password }),
};
