import { Response } from 'express';
import { env } from '../config/env';
import { REFRESH_TOKEN_COOKIE } from '../types/enums';

const REFRESH_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

export const setRefreshTokenCookie = (res: Response, refreshToken: string): void => {
  res.cookie(REFRESH_TOKEN_COOKIE, refreshToken, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: REFRESH_MAX_AGE,
    path: '/api/v1/auth',
  });
};

export const clearRefreshTokenCookie = (res: Response): void => {
  res.clearCookie(REFRESH_TOKEN_COOKIE, { path: '/api/v1/auth' });
};
