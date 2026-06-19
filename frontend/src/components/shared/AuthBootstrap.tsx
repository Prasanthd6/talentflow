import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { authApi } from '@/features/auth/api/authApi';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCredentials, logout } from '@/store/slices/authSlice';

interface AuthBootstrapProps {
  children: React.ReactNode;
}

// Restore session from refresh token cookie on app load
export function AuthBootstrap({ children }: AuthBootstrapProps) {
  const dispatch = useAppDispatch();
  const { isInitialized } = useAppSelector((state) => state.auth);

  useEffect(() => {
    const restoreSession = async () => {
      const accessToken = localStorage.getItem('accessToken');

      try {
        if (accessToken) {
          const { data } = await authApi.getMe();
          dispatch(
            setCredentials({
              user: data.data.user,
              accessToken,
              organization: data.data.organization,
            })
          );
        } else {
          const { data } = await authApi.refresh();
          dispatch(
            setCredentials({
              user: data.data.user,
              accessToken: data.data.tokens.accessToken,
            })
          );
        }
      } catch {
        dispatch(logout());
      }
    };

    if (!isInitialized) {
      restoreSession();
    }
  }, [dispatch, isInitialized]);

  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return <>{children}</>;
}
