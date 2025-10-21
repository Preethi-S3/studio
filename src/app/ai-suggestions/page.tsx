import AppLayout from "@/components/app-layout";
import { SuggestionTool } from "@/components/ai/suggestion-tool";
import { mockApplications } from "@/lib/mock-data";

export default function AiSuggestionsPage() {
    // In a real app, this data would be fetched for the logged-in user.
    const applications = mockApplications;

    return (
        <AppLayout allApplications={applications}>
            <SuggestionTool applications={applications} />
        </AppLayout>
    );
}
