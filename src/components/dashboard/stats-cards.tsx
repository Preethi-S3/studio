'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { JobApplication } from '@/lib/types';
import { Briefcase, CheckCircle, FileText, XCircle } from 'lucide-react';

export default function StatsCards({
  applications,
}: {
  applications: JobApplication[];
}) {
  const stats = React.useMemo(() => {
    return {
      total: applications.length,
      interviews: applications.filter(app => app.status === 'Interview').length,
      offers: applications.filter(app => app.status === 'Offer').length,
      rejected: applications.filter(app => app.status === 'Rejected').length,
    };
  }, [applications]);

  const cardData = [
    { title: "Total Applications", value: stats.total, icon: Briefcase },
    { title: "Interviews", value: stats.interviews, icon: FileText },
    { title: "Offers", value: stats.offers, icon: CheckCircle },
    { title: "Rejected", value: stats.rejected, icon: XCircle },
  ]

  return (
    <>
      {cardData.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
