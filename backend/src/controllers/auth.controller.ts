import '../types/express';
import { Request, Response } from 'express';
import { authService } from '../services/auth.service';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { setRefreshTokenCookie, clearRefreshTokenCookie } from '../utils/cookieUtils';
import { REFRESH_TOKEN_COOKIE } from '../types/enums';

export const register = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.register(req.body, req);
  setRefreshTokenCookie(res, result.tokens.refreshToken);

  return ApiResponse.success(
    res,
    {
      user: result.user,
      organization: result.organization,
      tokens: { accessToken: result.tokens.accessToken },
    },
    201
  );
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.login(req.body, req);
  setRefreshTokenCookie(res, result.tokens.refreshToken);

  return ApiResponse.success(res, {
    user: result.user,
    organization: result.organization,
    tokens: { accessToken: result.tokens.accessToken },
  });
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.[REFRESH_TOKEN_COOKIE] ?? req.body.refreshToken;

  if (!refreshToken) {
    return ApiResponse.error(res, 401, 'UNAUTHORIZED', 'Refresh token required');
  }

  const result = await authService.refresh(refreshToken);
  setRefreshTokenCookie(res, result.tokens.refreshToken);

  return ApiResponse.success(res, {
    user: result.user,
    tokens: { accessToken: result.tokens.accessToken },
  });
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  if (req.user) {
    await authService.logout(req.user.id, req);
  }

  clearRefreshTokenCookie(res);
  return ApiResponse.success(res, { message: 'Logged out successfully' });
});

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.getMe(req.user!.id);
  return ApiResponse.success(res, result);
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.forgotPassword(req.body.email);
  return ApiResponse.success(res, result);
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.resetPassword(req.body.token, req.body.password);
  return ApiResponse.success(res, result);
});
