import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ShieldAlert, FileText, Phone, Video } from 'lucide-react';
import type { Alert } from '@/lib/types';

type DashboardStatsProps = {
  alerts: Alert[];
};

export function DashboardStats({ alerts }: DashboardStatsProps) {
  const scamsDetected = alerts.filter((a) => a.isScam).length;
  const reportsAnalyzed = alerts.length;
  const callScams = alerts.filter((a) => a.isScam && a.type === 'call').length;
  const videoScams = alerts.filter(
    (a) => a.isScam && a.type === 'video'
  ).length;

  const stats = [
    {
      title: 'Scams Detected',
      value: scamsDetected,
      icon: ShieldAlert,
      color: 'text-destructive',
    },
    {
      title: 'Reports Analyzed',
      value: reportsAnalyzed,
      icon: FileText,
      color: 'text-primary',
    },
    {
      title: 'Voice Scams',
      value: callScams,
      icon: Phone,
      color: 'text-accent',
    },
    {
      title: 'Deepfake Attempts',
      value: videoScams,
      icon: Video,
      color: 'text-purple-500',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
