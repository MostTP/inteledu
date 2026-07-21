// src/api/auth.ts
import { api } from './client';

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  institution: string | null;
  department: string | null;
  date_joined: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  password_confirm: string;
  first_name?: string;
  last_name?: string;
  institution?: string;
  department?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  message: string;
}

export interface PasswordChangeData {
  old_password: string;
  new_password: string;
  new_password_confirm: string;
}

export const authApi = {
  login: (credentials: LoginCredentials) =>
    api.post<AuthResponse>('/auth/login/', credentials, { skipAuth: true }),

  register: (data: RegisterData) =>
    api.post<AuthResponse>('/auth/register/', data, { skipAuth: true }),

  logout: () => api.post('/auth/logout/', {}),

  getCurrentUser: () => api.get<User>('/auth/me/'),

  updateProfile: (data: Partial<User>) =>
    api.patch<{ user: User; message: string }>('/auth/profile/', data),

  changePassword: (data: PasswordChangeData) =>
    api.post<{ message: string; token: string }>('/auth/change-password/', data),
};