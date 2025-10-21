export type ApplicationStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export type JobApplication = {
  id: string;
  jobTitle: string;
  company: string;
  status: ApplicationStatus;
  dateApplied: string;
  interviewDate?: string;
  description?: string;
  url?: string;
};
