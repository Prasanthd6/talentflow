import { Request } from 'express';
import { ActivityLog } from '../models/ActivityLog.model';
import { logger } from '../utils/logger';

interface LogActivityParams {
  organizationId: string;
  userId: string;
  action: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  req?: Request;
}

export class ActivityLogService {
  async log(params: LogActivityParams): Promise<void> {
    try {
      await ActivityLog.create({
        organizationId: params.organizationId,
        userId: params.userId,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId,
        metadata: params.metadata ?? {},
        ipAddress: params.req?.ip,
        userAgent: params.req?.get('user-agent'),
      });
    } catch (error) {
      // Activity logging should not break the main request flow
      logger.error('Failed to write activity log', error);
    }
  }
}

export const activityLogService = new ActivityLogService();
