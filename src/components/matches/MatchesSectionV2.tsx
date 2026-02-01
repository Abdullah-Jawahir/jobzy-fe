import { useState, useEffect } from "react";
import { JobCard } from "@/components/jobs/JobCard";
import { Loader2, AlertCircle, TrendingUp } from "lucide-react";
import jobService from "@/services/jobService";
import type { Job } from "@/types/job";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function MatchesSectionV2() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadMatchedJobs();
  }, []);

  const loadMatchedJobs = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await jobService.getMatchedJobs();
      setJobs(data);
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || "Failed to load matched jobs");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-3" />
          <p className="text-muted-foreground">Finding your best matches...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <Button onClick={loadMatchedJobs} className="mt-4">
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-semibold text-foreground mb-2 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-accent" />
          Best Matches
        </h1>
        <p className="text-muted-foreground">
          Jobs that match your profile and preferences • {jobs.length} matches found
        </p>
      </div>

      {jobs.length === 0 ? (
        <div className="jobzy-card p-12 text-center">
          <TrendingUp className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No matches yet
          </h3>
          <p className="text-muted-foreground mb-6">
            Complete your profile and preferences to get personalized job matches
          </p>
          <Button variant="accent">Complete Profile</Button>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={{
                id: job.id.toString(),
                title: job.title,
                company: job.company,
                location: job.location,
                type: job.jobType,
                salary: job.salary,
                postedAt: new Date(job.postedAt).toLocaleDateString(),
                logo: job.companyLogoUrl,
                skills: job.skills,
                fitScore: job.fitScore,
                description: job.description,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
