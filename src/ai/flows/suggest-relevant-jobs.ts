'use server';

/**
 * @fileOverview AI-powered job suggestion flow.
 *
 * - suggestRelevantJobs - A function that suggests relevant job openings.
 * - SuggestRelevantJobsInput - The input type for the suggestRelevantJobs function.
 * - SuggestRelevantJobsOutput - The return type for the suggestRelevantJobs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelevantJobsInputSchema = z.object({
  userProfile: z
    .string()
    .describe("User's profile, including skills, experience, and education."),
  applicationHistory: z
    .string()
    .describe("User's job application history, including positions applied for and outcomes."),
});
export type SuggestRelevantJobsInput = z.infer<typeof SuggestRelevantJobsInputSchema>;

const SuggestRelevantJobsOutputSchema = z.object({
  jobSuggestions: z.array(
    z.object({
      title: z.string().describe('The title of the job.'),
      company: z.string().describe('The company offering the job.'),
      location: z.string().describe('The location of the job.'),
      description: z.string().describe('A brief description of the job.'),
      link: z.string().url().describe('A link to the job posting.'),
    })
  ).describe('A list of relevant job suggestions.'),
});
export type SuggestRelevantJobsOutput = z.infer<typeof SuggestRelevantJobsOutputSchema>;

export async function suggestRelevantJobs(
  input: SuggestRelevantJobsInput
): Promise<SuggestRelevantJobsOutput> {
  return suggestRelevantJobsFlow(input);
}

const jobScanner = ai.defineTool(
  {
    name: 'jobScanner',
    description: 'Scans job sites and returns relevant job postings based on the provided keywords.',
    inputSchema: z.object({
      keywords: z.string().describe('Keywords to search for in job postings.'),
    }),
    outputSchema: z.array(
      z.object({
        title: z.string().describe('The title of the job.'),
        company: z.string().describe('The company offering the job.'),
        location: z.string().describe('The location of the job.'),
        description: z.string().describe('A brief description of the job.'),
        link: z.string().url().describe('A link to the job posting.'),
      })
    ),
  },
  async (input) => {
    // Placeholder implementation for job scanning.
    // In a real application, this would involve scraping job sites or using a job search API.
    console.log(`Scanning for jobs with keywords: ${input.keywords}`);
    return [
      {
        title: 'Software Engineer',
        company: 'Google',
        location: 'Mountain View, CA',
        description: 'Develop and maintain software applications.',
        link: 'https://www.google.com/jobs',
      },
      {
        title: 'Data Scientist',
        company: 'Amazon',
        location: 'Seattle, WA',
        description: 'Analyze data to improve business outcomes.',
        link: 'https://www.amazon.com/jobs',
      },
    ];
  }
);

const prompt = ai.definePrompt({
  name: 'suggestRelevantJobsPrompt',
  input: {schema: SuggestRelevantJobsInputSchema},
  output: {schema: SuggestRelevantJobsOutputSchema},
  tools: [jobScanner],
  prompt: `Based on the user's profile and application history, suggest relevant job openings. Use the jobScanner tool to find job postings.

User Profile: {{{userProfile}}}
Application History: {{{applicationHistory}}}

Consider the user's skills, experience, and the types of jobs they have applied for in the past.  Use the jobScanner tool with appropriate keywords to find relevant job openings.

Job Suggestions:`, // removed the JSON instruction because output schema already enforces
});

const suggestRelevantJobsFlow = ai.defineFlow(
  {
    name: 'suggestRelevantJobsFlow',
    inputSchema: SuggestRelevantJobsInputSchema,
    outputSchema: SuggestRelevantJobsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
