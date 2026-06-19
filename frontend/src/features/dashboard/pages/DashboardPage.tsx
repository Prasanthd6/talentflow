import { useAuth } from '@/features/auth/hooks/useAuth';
import { StatsGrid } from '@/features/dashboard/components/StatsGrid';
import { HiringFunnelChart } from '@/features/dashboard/components/HiringFunnelChart';
import { MetricsPanel } from '@/features/dashboard/components/MetricsPanel';
import { RecentActivity } from '@/features/dashboard/components/RecentActivity';

export default function DashboardPage() {
  const { user, organization } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {user?.firstName}. Here&apos;s your hiring overview
          {organization ? ` for ${organization.name}` : ''}.
        </p>
      </div>

      <StatsGrid />

      <div className="grid gap-6 lg:grid-cols-3">
        <HiringFunnelChart />
        <MetricsPanel />
      </div>

      <RecentActivity />
    </div>
  );
}
