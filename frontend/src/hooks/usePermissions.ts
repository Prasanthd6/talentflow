import { UserRole } from '@/types/auth.types';
import { useAppSelector } from '@/store/hooks';

export function usePermissions() {
  const user = useAppSelector((state) => state.auth.user);

  const hasRole = (...roles: UserRole[]) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  const can = (action: string): boolean => {
    if (!user) return false;

    const permissions: Record<UserRole, string[]> = {
      admin: ['*'],
      recruiter: ['jobs:*', 'candidates:*', 'interviews:*', 'assessments:*'],
      hiring_manager: ['candidates:read', 'candidates:notes', 'interviews:*', 'assessments:read'],
      viewer: ['*:read'],
    };

    const userPermissions = permissions[user.role];
    if (userPermissions.includes('*')) return true;
    if (userPermissions.includes(action)) return true;

    const [resource] = action.split(':');
    return userPermissions.includes(`${resource}:*`) || userPermissions.includes('*:read');
  };

  return { user, hasRole, can };
}
