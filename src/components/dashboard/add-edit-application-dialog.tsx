"use client";

import * as React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { JobApplication, ApplicationStatus } from '@/lib/types';

const applicationSchema = z.object({
  jobTitle: z.string().min(1, 'Job title is required'),
  company: z.string().min(1, 'Company name is required'),
  status: z.enum(['Applied', 'Interview', 'Offer', 'Rejected']),
  dateApplied: z.string().min(1, 'Date applied is required'),
  interviewDate: z.string().optional(),
  url: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  description: z.string().optional(),
});

type ApplicationFormData = z.infer<typeof applicationSchema>;

interface AddEditApplicationDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  application?: JobApplication;
  onSave: (application: JobApplication) => void;
}

export function AddEditApplicationDialog({
  isOpen,
  setIsOpen,
  application,
  onSave,
}: AddEditApplicationDialogProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
  });

  React.useEffect(() => {
    if (isOpen && application) {
      reset({
        ...application,
        dateApplied: application.dateApplied,
        interviewDate: application.interviewDate,
      });
    } else if (isOpen) {
      reset({
        jobTitle: '',
        company: '',
        status: 'Applied',
        dateApplied: new Date().toISOString().split('T')[0],
        interviewDate: '',
        url: '',
        description: '',
      });
    }
  }, [isOpen, application, reset]);

  const onSubmit = (data: ApplicationFormData) => {
    onSave({
      id: application?.id || Date.now().toString(),
      ...data,
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>
              {application ? 'Edit Application' : 'Add Application'}
            </DialogTitle>
            <DialogDescription>
              {application
                ? "Update the details of your job application."
                : "Enter the details of a new job application to track."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="jobTitle" className="text-right">
                Job Title
              </Label>
              <div className="col-span-3">
                <Input id="jobTitle" {...register('jobTitle')} />
                {errors.jobTitle && (
                  <p className="text-red-500 text-xs mt-1">{errors.jobTitle.message}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="company" className="text-right">
                Company
              </Label>
              <div className="col-span-3">
                <Input id="company" {...register('company')} />
                {errors.company && (
                  <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">
                Status
              </Label>
               <div className="col-span-3">
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Applied">Applied</SelectItem>
                        <SelectItem value="Interview">Interview</SelectItem>
                        <SelectItem value="Offer">Offer</SelectItem>
                        <SelectItem value="Rejected">Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
               </div>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="dateApplied" className="text-right">
                Date Applied
              </Label>
              <div className="col-span-3">
                <Input id="dateApplied" type="date" {...register('dateApplied')} />
                {errors.dateApplied && <p className="text-red-500 text-xs mt-1">{errors.dateApplied.message}</p>}
              </div>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="interviewDate" className="text-right">
                Interview
              </Label>
              <div className="col-span-3">
                <Input id="interviewDate" type="date" {...register('interviewDate')} />
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="url" className="text-right">
                Job URL
              </Label>
              <div className="col-span-3">
                <Input id="url" placeholder="https://..." {...register('url')} />
                 {errors.url && <p className="text-red-500 text-xs mt-1">{errors.url.message}</p>}
              </div>
            </div>
             <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="description" className="text-right mt-2">
                Notes
              </Label>
              <div className="col-span-3">
                <Textarea id="description" {...register('description')} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
