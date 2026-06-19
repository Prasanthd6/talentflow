import '../types/express';
import { Request, Response } from 'express';
import { dashboardService } from '../services/dashboard.service';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const getStats = asyncHandler(async (req: Request, res: Response) => {
  const data = await dashboardService.getStats(req.user!.organizationId);
  return ApiResponse.success(res, data);
});

export const getFunnel = asyncHandler(async (req: Request, res: Response) => {
  const data = await dashboardService.getFunnel(req.user!.organizationId);
  return ApiResponse.success(res, data);
});

export const getMetrics = asyncHandler(async (req: Request, res: Response) => {
  const data = await dashboardService.getMetrics(req.user!.organizationId);
  return ApiResponse.success(res, data);
});

export const getRecentActivity = asyncHandler(async (req: Request, res: Response) => {
  const data = await dashboardService.getRecentActivity(req.user!.organizationId);
  return ApiResponse.success(res, data);
});
