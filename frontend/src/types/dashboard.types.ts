export interface DashboardStats {
  totalJobs: number;
  activeJobs: number;
  totalCandidates: number;
  interviewsThisWeek: number;
  assessmentsPending: number;
  offersSent: number;
  offersAccepted: number;
}

export interface FunnelStage {
  name: string;
  count: number;
  conversionRate: number;
}

export interface DashboardMetrics {
  conversionRate: number;
  timeToHire: number;
  timeToFill: number;
  offerAcceptanceRate: number;
}

export interface ActivityItem {
  id: string;
  action: string;
  entityType: string;
  entityId: string | null;
  metadata: Record<string, unknown>;
  createdAt: string;
  user: { firstName?: string; lastName?: string } | null;
}
