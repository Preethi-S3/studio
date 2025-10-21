"use client";

import { MoreHorizontal, Calendar, Link as LinkIcon, Edit, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { JobApplication } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const statusStyles = {
  Applied: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
  Interview: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
  Offer: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
  Rejected: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
};

interface ApplicationCardProps {
  application: JobApplication;
  onEdit: (app: JobApplication) => void;
  onDelete: (id: string) => void;
}

export function ApplicationCard({ application, onEdit, onDelete }: ApplicationCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="grid gap-1.5">
          <CardTitle>{application.jobTitle}</CardTitle>
          <CardDescription>{application.company}</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className={cn("border-none", statusStyles[application.status])}>
            {application.status}
          </Badge>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">More</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(application)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-900/50"
                onClick={() => onDelete(application.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm text-muted-foreground">
        <div className="flex items-center">
          <Calendar className="mr-2 h-4 w-4" />
          <span>Applied on {format(new Date(application.dateApplied), 'MMM d, yyyy')}</span>
        </div>
        {application.interviewDate && (
          <div className="flex items-center">
            <Calendar className="mr-2 h-4 w-4 text-primary" />
            <span className="font-medium text-foreground/80">
              Interview on {format(new Date(application.interviewDate), 'MMM d, yyyy')}
            </span>
          </div>
        )}
        {application.url && (
          <div className="flex items-center">
            <LinkIcon className="mr-2 h-4 w-4" />
            <a href={application.url} target="_blank" rel="noopener noreferrer" className="hover:underline text-primary">
              View Job Post
            </a>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
