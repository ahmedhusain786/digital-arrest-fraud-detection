import { Header } from '@/components/layout/header';
import { DashboardStats } from '@/components/dashboard-stats';
import { RecentAlertsTable } from '@/components/recent-alerts-table';
import { mockAlerts } from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <DashboardStats alerts={mockAlerts} />
        <RecentAlertsTable alerts={mockAlerts} />
      </main>
    </div>
  );
}
