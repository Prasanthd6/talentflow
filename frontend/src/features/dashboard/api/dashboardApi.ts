import { apiClient } from '@/lib/axios';
import type { ApiResponse } from '@/types/auth.types';
import type { ActivityItem, DashboardMetrics, DashboardStats, FunnelStage } from '@/types/dashboard.types';

export const dashboardApi = {
  getStats: () => apiClient.get<ApiResponse<DashboardStats>>('/dashboard/stats'),
  getFunnel: () => apiClient.get<ApiResponse<{ stages: FunnelStage[] }>>('/dashboard/funnel'),
  getMetrics: () => apiClient.get<ApiResponse<DashboardMetrics>>('/dashboard/metrics'),
  getRecentActivity: () => apiClient.get<ApiResponse<ActivityItem[]>>('/dashboard/recent-activity'),
};
