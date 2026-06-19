import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '@/features/auth/api/authApi';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCredentials, setLoading, logout as logoutAction } from '@/store/slices/authSlice';
import type { LoginPayload, RegisterPayload } from '@/types/auth.types';

export function useAuth() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, organization, isAuthenticated, isLoading, isInitialized } = useAppSelector(
    (state) => state.auth
  );

  const login = useCallback(
    async (payload: LoginPayload) => {
      dispatch(setLoading(true));
      try {
        const { data } = await authApi.login(payload);
        dispatch(
          setCredentials({
            user: data.data.user,
            accessToken: data.data.tokens.accessToken,
            organization: data.data.organization,
          })
        );
        navigate('/dashboard');
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch, navigate]
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      dispatch(setLoading(true));
      try {
        const { data } = await authApi.register(payload);
        dispatch(
          setCredentials({
            user: data.data.user,
            accessToken: data.data.tokens.accessToken,
            organization: data.data.organization,
          })
        );
        navigate('/dashboard');
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch, navigate]
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Clear local session even if API call fails
    } finally {
      dispatch(logoutAction());
      navigate('/login');
    }
  }, [dispatch, navigate]);

  return {
    user,
    organization,
    isAuthenticated,
    isLoading,
    isInitialized,
    login,
    register,
    logout,
  };
}
