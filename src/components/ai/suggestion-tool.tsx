"use client";

import * as React from "react";
import { useFormState } from "react-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Lightbulb } from "lucide-react";
import type { JobApplication } from "@/lib/types";
import { suggestRelevantJobs, type SuggestRelevantJobsOutput } from "@/ai/flows/suggest-relevant-jobs";
import { SuggestionCard } from "./suggestion-card";
import MainHeader from "../main-header";
import { useToast } from "@/hooks/use-toast";

type FormState = {
  suggestions?: SuggestRelevantJobsOutput['jobSuggestions'];
  error?: string;
} | null;

export function SuggestionTool({ applications }: { applications: JobApplication[] }) {
  const { toast } = useToast();
  
  const suggestAction = async (prevState: FormState, formData: FormData): Promise<FormState> => {
    const userProfile = formData.get("userProfile") as string;
    
    if (!userProfile.trim()) {
      return { error: "Please provide your profile or resume." };
    }

    const applicationHistory = applications
      .map(app => `${app.jobTitle} at ${app.company} - Status: ${app.status}`)
      .join('\n');

    try {
      const result = await suggestRelevantJobs({ userProfile, applicationHistory });
      if (!result || !result.jobSuggestions || result.jobSuggestions.length === 0) {
        return { error: "No suggestions found. Try refining your profile." };
      }
      return { suggestions: result.jobSuggestions };
    } catch (e) {
      const error = e instanceof Error ? e.message : "An unknown error occurred.";
      toast({
        variant: "destructive",
        title: "AI Suggestion Failed",
        description: error,
      });
      return { error };
    }
  };

  const [state, formAction] = useFormState(suggestAction, null);

  return (
    <>
      <MainHeader title="AI Job Suggestions" applications={applications} />
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <Card>
          <CardHeader>
            <CardTitle>Get Job Suggestions</CardTitle>
            <CardDescription>
              Paste your resume or a summary of your skills and experience below. Our AI will suggest relevant job openings based on your profile and application history.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <div className="grid w-full gap-1.5">
                <Label htmlFor="userProfile">Your Profile / Resume</Label>
                <Textarea
                  placeholder="e.g., Experienced frontend developer proficient in React, TypeScript, and Next.js..."
                  id="userProfile"
                  name="userProfile"
                  rows={8}
                />
              </div>
              <SubmitButton />
              {state?.error && <p className="text-sm font-medium text-destructive">{state.error}</p>}
            </form>
          </CardContent>
        </Card>

        {state?.suggestions && (
          <div className="mt-6">
            <h2 className="text-2xl font-semibold tracking-tight mb-4 flex items-center gap-2">
              <Lightbulb className="text-accent" />
              Suggested For You
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {state.suggestions.map((suggestion, index) => (
                <SuggestionCard key={index} suggestion={suggestion} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function SubmitButton() {
    const [pending, setPending] = React.useState(false);
    React.useEffect(() => {
        const form = document.querySelector('form');
        if (form) {
            const handleSubmit = () => {
                if (form.checkValidity()) {
                    setPending(true);
                }
            };
            form.addEventListener('submit', handleSubmit);
            return () => form.removeEventListener('submit', handleSubmit);
        }
    }, []);

    // This is a workaround to reset pending state after form submission.
    // In a real app with react-hook-form, `isSubmitting` would be used.
    React.useEffect(() => {
        if(pending) {
            setTimeout(() => setPending(false), 2000); // Reset after a delay
        }
    }, [pending]);


  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        "Get Suggestions"
      )}
    </Button>
  );
}
