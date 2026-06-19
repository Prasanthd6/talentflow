import { TrendingUp, Clock, Timer, ThumbsUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useDashboardMetrics } from '@/features/dashboard/hooks/useDashboard';

export function MetricsPanel() {
  const { data, isLoading } = useDashboardMetrics();

  const metrics = [
    { label: 'Conversion Rate', value: `${data?.conversionRate ?? 0}%`, icon: TrendingUp },
    { label: 'Time to Hire', value: `${data?.timeToHire ?? 0} days`, icon: Clock },
    { label: 'Time to Fill', value: `${data?.timeToFill ?? 0} days`, icon: Timer },
    { label: 'Offer Acceptance', value: `${data?.offerAcceptanceRate ?? 0}%`, icon: ThumbsUp },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Key Metrics</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)
          : metrics.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-md bg-primary/10 p-2">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">{label}</span>
                </div>
                <span className="text-lg font-semibold">{value}</span>
              </div>
            ))}
      </CardContent>
    </Card>
  );
}
