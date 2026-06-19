import mongoose from 'mongoose';
import { Job } from '../models/Job.model';
import { Candidate } from '../models/Candidate.model';
import { Interview } from '../models/Interview.model';
import { Assessment } from '../models/Assessment.model';
import { ActivityLog } from '../models/ActivityLog.model';

const FUNNEL_STAGES = ['applied', 'screened', 'assessment', 'interview', 'offer', 'joined'] as const;

export class DashboardService {
  private orgFilter(organizationId: string) {
    return { organizationId: new mongoose.Types.ObjectId(organizationId), isDeleted: { $ne: true } };
  }

  async getStats(organizationId: string) {
    const filter = this.orgFilter(organizationId);
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    weekStart.setHours(0, 0, 0, 0);

    const [totalJobs, activeJobs, totalCandidates, interviewsThisWeek, assessmentsPending, offerStats] =
      await Promise.all([
        Job.countDocuments(filter),
        Job.countDocuments({ ...filter, status: 'published' }),
        Candidate.countDocuments(filter),
        Interview.countDocuments({
          organizationId: filter.organizationId,
          scheduledAt: { $gte: weekStart },
          status: 'scheduled',
        }),
        Assessment.countDocuments({
          organizationId: filter.organizationId,
          status: { $in: ['pending', 'in_progress'] },
        }),
        Candidate.aggregate([
          { $match: filter },
          { $unwind: '$applications' },
          { $match: { 'applications.currentStage': { $in: ['offer', 'joined'] } } },
          {
            $group: {
              _id: '$applications.currentStage',
              count: { $sum: 1 },
            },
          },
        ]),
      ]);

    const offersSentCount =
      (offerStats.find((s) => s._id === 'offer')?.count ?? 0) +
      (offerStats.find((s) => s._id === 'joined')?.count ?? 0);
    const offersAcceptedCount = offerStats.find((s) => s._id === 'joined')?.count ?? 0;

    return {
      totalJobs,
      activeJobs,
      totalCandidates,
      interviewsThisWeek,
      assessmentsPending,
      offersSent: offersSentCount,
      offersAccepted: offersAcceptedCount,
    };
  }

  async getFunnel(organizationId: string) {
    const filter = this.orgFilter(organizationId);

    const stageCounts = await Candidate.aggregate([
      { $match: filter },
      { $unwind: '$applications' },
      { $match: { 'applications.status': { $ne: 'rejected' } } },
      { $group: { _id: '$applications.currentStage', count: { $sum: 1 } } },
    ]);

    const countMap = Object.fromEntries(stageCounts.map((s) => [s._id, s.count]));
    const totalApplications = stageCounts.reduce((sum, s) => sum + s.count, 0) || 1;

    return {
      stages: FUNNEL_STAGES.map((name, index) => {
        const count = index === 0 ? totalApplications : (countMap[name] ?? 0);
        const prevCount =
          index === 0 ? totalApplications : (countMap[FUNNEL_STAGES[index - 1]] ?? 0) || totalApplications;
        const conversionRate =
          index === 0 ? 100 : Math.round((count / prevCount) * 1000) / 10;

        return {
          name: name.charAt(0).toUpperCase() + name.slice(1),
          count,
          conversionRate,
        };
      }),
    };
  }

  async getMetrics(organizationId: string) {
    const filter = this.orgFilter(organizationId);

    const [totalApps, hiredApps, offerApps, avgTimeResult] = await Promise.all([
      Candidate.aggregate([
        { $match: filter },
        { $unwind: '$applications' },
        { $count: 'total' },
      ]),
      Candidate.aggregate([
        { $match: filter },
        { $unwind: '$applications' },
        { $match: { 'applications.currentStage': 'joined' } },
        { $count: 'total' },
      ]),
      Candidate.aggregate([
        { $match: filter },
        { $unwind: '$applications' },
        { $match: { 'applications.currentStage': { $in: ['offer', 'joined'] } } },
        { $count: 'total' },
      ]),
      Candidate.aggregate([
        { $match: filter },
        { $unwind: '$applications' },
        { $match: { 'applications.currentStage': 'joined' } },
        {
          $project: {
            days: {
              $divide: [{ $subtract: ['$$NOW', '$applications.appliedAt'] }, 1000 * 60 * 60 * 24],
            },
          },
        },
        { $group: { _id: null, avgDays: { $avg: '$days' } } },
      ]),
    ]);

    const total = totalApps[0]?.total ?? 0;
    const hired = hiredApps[0]?.total ?? 0;
    const offers = offerApps[0]?.total ?? 0;

    return {
      conversionRate: total > 0 ? Math.round((hired / total) * 1000) / 10 : 0,
      timeToHire: Math.round(avgTimeResult[0]?.avgDays ?? 0),
      timeToFill: Math.round((avgTimeResult[0]?.avgDays ?? 0) * 1.2),
      offerAcceptanceRate: offers > 0 ? Math.round((hired / offers) * 1000) / 10 : 0,
    };
  }

  async getRecentActivity(organizationId: string, limit = 10) {
    const logs = await ActivityLog.find({ organizationId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('userId', 'firstName lastName');

    return logs.map((log) => ({
      id: String(log._id),
      action: log.action,
      entityType: log.entityType,
      entityId: log.entityId ? String(log.entityId) : null,
      metadata: log.metadata,
      createdAt: log.createdAt,
      user: log.userId
        ? {
            firstName: (log.userId as { firstName?: string }).firstName,
            lastName: (log.userId as { lastName?: string }).lastName,
          }
        : null,
    }));
  }
}

export const dashboardService = new DashboardService();
