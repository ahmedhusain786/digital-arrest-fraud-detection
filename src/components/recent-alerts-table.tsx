'use client';

import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  MoreHorizontal,
  Mail,
  MessageSquare,
  Phone,
  Video,
} from 'lucide-react';
import type { Alert } from '@/lib/types';
import { AlertDetails } from './alert-details';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type RecentAlertsTableProps = {
  alerts: Alert[];
};

const typeIcons = {
  email: <Mail className="h-4 w-4 text-muted-foreground" />,
  sms: <MessageSquare className="h-4 w-4 text-muted-foreground" />,
  call: <Phone className="h-4 w-4 text-muted-foreground" />,
  video: <Video className="h-4 w-4 text-muted-foreground" />,
};

function FormattedTimestamp({ timestamp }: { timestamp: string }) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    setFormattedDate(new Date(timestamp).toLocaleString());
  }, [timestamp]);

  return <>{formattedDate}</>;
}

export function RecentAlertsTable({ alerts }: RecentAlertsTableProps) {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleViewDetails = (alert: Alert) => {
    setSelectedAlert(alert);
    setIsSheetOpen(true);
  };

  return (
    <>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
          <CardDescription>
            A log of all detected potential scam attempts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">Type</span>
                </TableHead>
                <TableHead>Sender/Source</TableHead>
                <TableHead>Content Snippet</TableHead>
                <TableHead className="hidden md:table-cell">Risk Level</TableHead>
                <TableHead className="hidden md:table-cell">Timestamp</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((alert) => {
                const riskColor =
                  alert.riskLevel === 'High'
                    ? 'destructive'
                    : alert.riskLevel === 'Medium'
                    ? 'secondary'
                    : 'default';
                return (
                  <TableRow key={alert.id}>
                    <TableCell className="hidden sm:table-cell">
                      {typeIcons[alert.type]}
                    </TableCell>
                    <TableCell className="font-medium">{alert.sender}</TableCell>
                    <TableCell className="max-w-[300px] truncate">
                      {alert.content}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant={riskColor}>{alert.riskLevel}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <FormattedTimestamp timestamp={alert.timestamp} />
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDetails(alert)}>
                            View Details
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <AlertDetails
        alert={selectedAlert}
        open={isSheetOpen}
        onOpenChange={setIsSheetOpen}
      />
    </>
  );
}
