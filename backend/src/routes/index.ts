import { Router, Request, Response } from 'express';
import { getDatabaseStatus } from '../config/database';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import authRoutes from './auth.routes';
import dashboardRoutes from './dashboard.routes';

const router = Router();

// Health check — used by Render deployment and local dev verification
router.get(
  '/health',
  asyncHandler(async (_req: Request, res: Response) => {
    const dbStatus = getDatabaseStatus();

    return ApiResponse.success(res, {
      status: 'ok',
      timestamp: new Date().toISOString(),
      db: dbStatus,
      version: '1.0.0',
    });
  })
);

// Authentication routes
router.use('/auth', authRoutes);

// Dashboard routes
router.use('/dashboard', dashboardRoutes);

export default router;
