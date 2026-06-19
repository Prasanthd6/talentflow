import {
  Briefcase,
  BriefcaseBusiness,
  Users,
  Calendar,
  ClipboardList,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { StatCard } from '@/components/molecules/StatCard';
import { useDashboardStats } from '@/features/dashboard/hooks/useDashboard';

export function StatsGrid() {
  const { data, isLoading } = useDashboardStats();

  const stats = [
    { title: 'Total Jobs', value: data?.totalJobs ?? 0, icon: Briefcase },
    { title: 'Active Jobs', value: data?.activeJobs ?? 0, icon: BriefcaseBusiness },
    { title: 'Candidates', value: data?.totalCandidates ?? 0, icon: Users },
    { title: 'Interviews', value: data?.interviewsThisWeek ?? 0, subtitle: 'This week', icon: Calendar },
    { title: 'Assessments', value: data?.assessmentsPending ?? 0, subtitle: 'Pending', icon: ClipboardList },
    { title: 'Offers Sent', value: data?.offersSent ?? 0, icon: Send },
    {
      title: 'Offers Accepted',
      value: data?.offersAccepted ?? 0,
      subtitle: data?.offersSent ? `${Math.round(((data?.offersAccepted ?? 0) / data.offersSent) * 100)}% rate` : undefined,
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} loading={isLoading} />
      ))}
    </div>
  );
}
