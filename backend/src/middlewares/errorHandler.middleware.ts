import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { logger } from '../utils/logger';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): Response => {
  // Handle known operational errors
  if (err instanceof ApiError) {
    return ApiResponse.error(res, err.statusCode, err.code, err.message, err.details);
  }

  // Log unexpected errors without exposing internals in production
  logger.error('Unhandled error', { message: err.message, stack: err.stack });

  const message =
    process.env.NODE_ENV === 'production' ? 'Something went wrong' : err.message;

  return ApiResponse.error(res, 500, 'INTERNAL_ERROR', message);
};

// Catch-all for unmatched routes
export const notFoundHandler = (_req: Request, res: Response): Response => {
  return ApiResponse.error(res, 404, 'NOT_FOUND', 'Route not found');
};
