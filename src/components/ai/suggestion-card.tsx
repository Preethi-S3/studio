import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { SuggestRelevantJobsOutput } from "@/ai/flows/suggest-relevant-jobs";
import { ArrowUpRight, MapPin } from "lucide-react";

type Suggestion = SuggestRelevantJobsOutput['jobSuggestions'][0];

interface SuggestionCardProps {
  suggestion: Suggestion;
}

export function SuggestionCard({ suggestion }: SuggestionCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>{suggestion.title}</CardTitle>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{suggestion.company}</span>
            <div className="flex items-center">
                <MapPin className="mr-1 h-3 w-3" />
                <span>{suggestion.location}</span>
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <CardDescription>{suggestion.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Button asChild variant="secondary" className="w-full">
          <a href={suggestion.link} target="_blank" rel="noopener noreferrer">
            View Job
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
