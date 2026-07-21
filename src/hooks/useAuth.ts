// src/hooks/useAuth.ts
import { useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/auth';
import type { User } from '../api/auth';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  });

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      if (token && storedUser) {
        try {
          const user = await authApi.getCurrentUser();
          setState({ user, isLoading: false, isAuthenticated: true });
          localStorage.setItem('user', JSON.stringify(user));
        } catch {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setState({ user: null, isLoading: false, isAuthenticated: false });
        }
      } else {
        setState({ user: null, isLoading: false, isAuthenticated: false });
      }
    };
    initAuth();
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const response = await authApi.login({ username, password });
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    setState({ user: response.user, isLoading: false, isAuthenticated: true });
    return response;
  }, []);

  const register = useCallback(async (data: Parameters<typeof authApi.register>[0]) => {
    const response = await authApi.register(data);
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    setState({ user: response.user, isLoading: false, isAuthenticated: true });
    return response;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setState({ user: null, isLoading: false, isAuthenticated: false });
    }
  }, []);

  const updateProfile = useCallback(async (data: Partial<User>) => {
    const response = await authApi.updateProfile(data);
    setState(prev => ({ ...prev, user: response.user }));
    localStorage.setItem('user', JSON.stringify(response.user));
    return response;
  }, []);

  return {
    ...state,
    login,
    register,
    logout,
    updateProfile,
  };
}