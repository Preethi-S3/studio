"use client";

import * as React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import type { JobApplication, ApplicationStatus } from '@/lib/types';
import { ApplicationCard } from './application-card';

const statuses: ApplicationStatus[] = ["Applied", "Interview", "Offer", "Rejected"];

interface ApplicationListProps {
  applications: JobApplication[];
  onEdit: (app: JobApplication) => void;
  onDelete: (id: string) => void;
}

export function ApplicationList({ applications, onEdit, onDelete }: ApplicationListProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeStatus, setActiveStatus] = React.useState<ApplicationStatus | 'All'>('All');

  const filteredApplications = React.useMemo(() => {
    return applications.filter(app => {
      const matchesStatus = activeStatus === 'All' || app.status === activeStatus;
      const matchesSearch =
        app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.company.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [applications, searchTerm, activeStatus]);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle>My Applications</CardTitle>
            <CardDescription>
              Manage your job applications here.
            </CardDescription>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by title or company..."
              className="w-full sm:w-[300px] bg-background pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-4 flex-wrap">
          <Button
            variant={activeStatus === 'All' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveStatus('All')}
          >
            All ({applications.length})
          </Button>
          {statuses.map(status => (
            <Button
              key={status}
              variant={activeStatus === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveStatus(status)}
            >
              {status} ({applications.filter(app => app.status === status).length})
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {filteredApplications.length > 0 ? (
          filteredApplications.map(app => (
            <ApplicationCard key={app.id} application={app} onEdit={onEdit} onDelete={onDelete} />
          ))
        ) : (
          <div className="text-center py-10 text-muted-foreground">
            <p>No applications found.</p>
            <p className="text-sm">Try adjusting your search or filters.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
