'use client';

import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { ReportForm } from '@/components/report-form';
import { useState } from 'react';

type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  const [isReportFormOpen, setIsReportFormOpen] = useState(false);

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      </div>
      <Button onClick={() => setIsReportFormOpen(true)}>
        <PlusCircle className="mr-2 h-4 w-4" />
        Report Suspicious Message
      </Button>
      <ReportForm open={isReportFormOpen} onOpenChange={setIsReportFormOpen} />
    </header>
  );
}
