import { Outlet } from 'react-router-dom';
import { APP_NAME } from '@/lib/constants';

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background via-background to-muted/40 p-4">
      <div className="mb-8 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
          TF
        </div>
        <span className="text-xl font-semibold">{APP_NAME}</span>
      </div>

      <div className="w-full max-w-md">
        <Outlet />
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {APP_NAME}. Recruitment Intelligence Platform.
      </p>
    </div>
  );
}
