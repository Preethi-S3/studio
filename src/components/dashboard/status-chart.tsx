'use client';

import * as React from 'react';
import { Pie, PieChart, Cell } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from '@/components/ui/chart';
import type { JobApplication } from '@/lib/types';

export default function StatusChart({
  applications,
}: {
  applications: JobApplication[];
}) {
  const chartData = React.useMemo(() => {
    const statusCounts = applications.reduce(
      (acc, app) => {
        acc[app.status] = (acc[app.status] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    return Object.entries(statusCounts).map(([status, count]) => ({
      status,
      count,
    }));
  }, [applications]);

  const chartConfig = {
    count: {
      label: 'Count',
    },
    Applied: {
      label: 'Applied',
      color: 'hsl(var(--chart-1))',
    },
    Interview: {
      label: 'Interview',
      color: 'hsl(var(--chart-2))',
    },
    Offer: {
      label: 'Offer',
      color: 'hsl(var(--chart-3))',
    },
    Rejected: {
      label: 'Rejected',
      color: 'hsl(var(--chart-4))',
    },
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Application Status</CardTitle>
        <CardDescription>
          A breakdown of your job application statuses.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="status" hideLabel />} />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="status"
              innerRadius={60}
              strokeWidth={5}
            >
              {chartData.map((entry, index) => (
                 <Cell key={`cell-${index}`} fill={chartConfig[entry.status as keyof typeof chartConfig]?.color} />
              ))}
            </Pie>
             <ChartLegend content={<ChartLegendContent nameKey="status" />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
