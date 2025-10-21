"use client";

import { Bell, CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import type { JobApplication } from '@/lib/types';
import { format, isWithinInterval, addDays } from 'date-fns';
import { useMemo } from 'react';

export function NotificationsPopover({
  applications,
}: {
  applications: JobApplication[];
}) {
  const upcomingInterviews = useMemo(() => {
    const today = new Date();
    const inOneWeek = addDays(today, 7);
    return applications.filter(app => {
      if (!app.interviewDate) return false;
      const interviewDate = new Date(app.interviewDate);
      return isWithinInterval(interviewDate, { start: today, end: inOneWeek });
    });
  }, [applications]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative"
        >
          <Bell className="h-4 w-4" />
          {upcomingInterviews.length > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
              {upcomingInterviews.length}
            </span>
          )}
          <span className="sr-only">Toggle notifications</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Notifications</h4>
            <p className="text-sm text-muted-foreground">
              You have {upcomingInterviews.length} upcoming interviews.
            </p>
          </div>
          <div className="grid gap-2">
            {upcomingInterviews.length > 0 ? (
              upcomingInterviews.map(app => (
                <div
                  key={app.id}
                  className="grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0"
                >
                  <span className="flex h-2 w-2 translate-y-1 rounded-full bg-primary" />
                  <div className="grid gap-1">
                    <p className="text-sm font-medium leading-none">
                      Interview: {app.company}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                       <CalendarCheck className="h-3 w-3" /> {format(new Date(app.interviewDate!), 'EEE, MMM d')}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No upcoming interviews.
              </p>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
