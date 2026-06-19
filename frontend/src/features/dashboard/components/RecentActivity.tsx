import { formatDistanceToNow } from '@/lib/formatDate';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useRecentActivity } from '@/features/dashboard/hooks/useDashboard';

const actionLabels: Record<string, string> = {
  'user.login': 'User logged in',
  'user.registered': 'New user registered',
  'user.logout': 'User logged out',
  'candidate.created': 'New candidate added',
  'job.published': 'Job published',
  'interview.scheduled': 'Interview scheduled',
  'assessment.completed': 'Assessment completed',
};

export function RecentActivity() {
  const { data, isLoading } = useRecentActivity();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          <ul className="space-y-3">
            {(data ?? []).map((item) => (
              <li key={item.id} className="flex items-start gap-3 text-sm">
                <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <div className="flex-1">
                  <p className="font-medium">{actionLabels[item.action] ?? item.action}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.user ? `${item.user.firstName} ${item.user.lastName} · ` : ''}
                    {formatDistanceToNow(item.createdAt)}
                  </p>
                </div>
              </li>
            ))}
            {(data ?? []).length === 0 && (
              <p className="py-4 text-center text-sm text-muted-foreground">No recent activity</p>
            )}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
