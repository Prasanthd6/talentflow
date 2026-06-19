export const USER_ROLES = ['admin', 'recruiter', 'hiring_manager', 'viewer'] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const DEFAULT_HIRING_STAGES = [
  'applied',
  'screened',
  'assessment',
  'interview',
  'offer',
  'joined',
  'rejected',
] as const;

export const REFRESH_TOKEN_COOKIE = 'refreshToken';
