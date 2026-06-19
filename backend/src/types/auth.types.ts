import { UserRole } from './enums';

export interface TokenPayload {
  userId: string;
  organizationId: string;
  email: string;
  role: UserRole;
}

export interface AuthenticatedUser {
  id: string;
  organizationId: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
}
