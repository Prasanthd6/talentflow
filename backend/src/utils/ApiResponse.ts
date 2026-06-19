import { Response } from 'express';

interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface ApiResponseBody<T> {
  success: boolean;
  data: T | null;
  error: { code: string; message: string; details?: unknown } | null;
  meta?: PaginationMeta;
}

export class ApiResponse {
  static success<T>(res: Response, data: T, statusCode = 200, meta?: PaginationMeta): Response {
    const body: ApiResponseBody<T> = {
      success: true,
      data,
      error: null,
      ...(meta && { meta }),
    };
    return res.status(statusCode).json(body);
  }

  static error(
    res: Response,
    statusCode: number,
    code: string,
    message: string,
    details?: unknown
  ): Response {
    const body: ApiResponseBody<null> = {
      success: false,
      data: null,
      error: { code, message, ...(details !== undefined && { details }) },
    };
    return res.status(statusCode).json(body);
  }
}
