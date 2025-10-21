import type { JobApplication } from './types';

export const mockApplications: JobApplication[] = [
  {
    id: '1',
    jobTitle: 'Frontend Developer',
    company: 'Vercel',
    status: 'Interview',
    dateApplied: '2024-06-15',
    interviewDate: '2024-07-25',
    url: 'https://vercel.com/careers',
    description: 'Developing the next generation of web experiences.'
  },
  {
    id: '2',
    jobTitle: 'Full-Stack Engineer',
    company: 'Google',
    status: 'Applied',
    dateApplied: '2024-07-01',
    url: 'https://careers.google.com',
    description: 'Working on Google Search features.'
  },
  {
    id: '3',
    jobTitle: 'Product Designer',
    company: 'Figma',
    status: 'Offer',
    dateApplied: '2024-05-20',
    interviewDate: '2024-06-10',
    url: 'https://figma.com/careers',
    description: 'Designing intuitive and powerful tools for designers.'
  },
  {
    id: '4',
    jobTitle: 'Backend Developer',
    company: 'Stripe',
    status: 'Rejected',
    dateApplied: '2024-06-22',
    interviewDate: '2024-07-05',
    url: 'https://stripe.com/jobs',
    description: 'Building the economic infrastructure for the internet.'
  },
  {
    id: '5',
    jobTitle: 'Data Scientist',
    company: 'Netflix',
    status: 'Applied',
    dateApplied: '2024-07-10',
    description: 'Analyzing viewing patterns to improve recommendations.'
  },
    {
    id: '6',
    jobTitle: 'DevOps Engineer',
    company: 'Amazon Web Services',
    status: 'Interview',
    dateApplied: '2024-06-28',
    interviewDate: '2024-07-28',
    url: 'https://aws.amazon.com/careers/',
    description: 'Maintain and improve the infrastructure for cloud services.'
  },
];
