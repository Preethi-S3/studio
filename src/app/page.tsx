"use client";

import * as React from 'react';
import type { JobApplication } from '@/lib/types';
import { mockApplications } from '@/lib/mock-data';
import AppLayout from '@/components/app-layout';
import MainHeader from '@/components/main-header';
import StatsCards from '@/components/dashboard/stats-cards';
import StatusChart from '@/components/dashboard/status-chart';
import { ApplicationList } from '@/components/dashboard/application-list';
import { AddEditApplicationDialog } from '@/components/dashboard/add-edit-application-dialog';

export default function DashboardPage() {
  const [applications, setApplications] =
    React.useState<JobApplication[]>(mockApplications);
  const [editingApplication, setEditingApplication] = React.useState<
    JobApplication | undefined
  >(undefined);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const handleAddApplication = () => {
    setEditingApplication(undefined);
    setIsDialogOpen(true);
  };

  const handleEditApplication = (app: JobApplication) => {
    setEditingApplication(app);
    setIsDialogOpen(true);
  };

  const handleDeleteApplication = (id: string) => {
    setApplications(apps => apps.filter(app => app.id !== id));
  };

  const handleSaveApplication = (app: JobApplication) => {
    if (editingApplication) {
      setApplications(apps =>
        apps.map(currentApp => (currentApp.id === app.id ? app : currentApp))
      );
    } else {
      setApplications(apps => [...apps, { ...app, id: Date.now().toString() }]);
    }
  };

  return (
    <AppLayout allApplications={applications}>
      <MainHeader
        title="Dashboard"
        onAddApplication={handleAddApplication}
        applications={applications}
      />
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCards applications={applications} />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="col-span-4">
            <ApplicationList
              applications={applications}
              onEdit={handleEditApplication}
              onDelete={handleDeleteApplication}
            />
          </div>
          <div className="col-span-4 lg:col-span-3">
             <StatusChart applications={applications} />
          </div>
        </div>
      </div>
      <AddEditApplicationDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        application={editingApplication}
        onSave={handleSaveApplication}
      />
    </AppLayout>
  );
}
