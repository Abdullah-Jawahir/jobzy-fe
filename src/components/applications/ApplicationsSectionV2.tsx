import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Send,
  Clock,
  CheckCircle2,
  XCircle,
  Calendar,
  Building2,
  ExternalLink,
  MessageSquare,
  Loader2,
  AlertCircle,
} from "lucide-react";
import applicationService from "@/services/applicationService";
import type { Application } from "@/types/application";
import { Alert, AlertDescription } from "@/components/ui/alert";

type ApplicationStatus =
  | "PENDING"
  | "SUBMITTED"
  | "REVIEWING"
  | "REJECTED"
  | "ACCEPTED"
  | "WITHDRAWN";

const statusConfig: Record<
  ApplicationStatus,
  { label: string; color: string; icon: React.ElementType }
> = {
  PENDING: {
    label: "Pending",
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    icon: Clock,
  },
  SUBMITTED: {
    label: "Submitted",
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    icon: Send,
  },
  REVIEWING: {
    label: "In Review",
    color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    icon: Clock,
  },
  ACCEPTED: {
    label: "Accepted",
    color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    icon: CheckCircle2,
  },
  REJECTED: {
    label: "Rejected",
    color: "bg-red-500/10 text-red-500 border-red-500/20",
    icon: XCircle,
  },
  WITHDRAWN: {
    label: "Withdrawn",
    color: "bg-muted text-muted-foreground border-border",
    icon: XCircle,
  },
};

export function ApplicationsSectionV2() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await applicationService.getUserApplications();
      setApplications(data);
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || "Failed to load applications");
    } finally {
      setIsLoading(false);
    }
  };

  const handleWithdraw = async (id: number) => {
    try {
      await applicationService.deleteApplication(id);
      setApplications(apps => apps.filter(app => app.id !== id));
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      alert(error.response?.data?.message || "Failed to withdraw application");
    }
  };

  const activeApplications = applications.filter(
    (app) => app.status !== "REJECTED" && app.status !== "WITHDRAWN"
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-3" />
          <p className="text-muted-foreground">Loading applications...</p>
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
        <Button onClick={loadApplications} className="mt-4">
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-semibold text-foreground mb-2">
          My Applications
        </h1>
        <p className="text-muted-foreground">
          Track and manage your job applications
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="jobzy-card p-4">
          <div className="text-2xl font-bold text-foreground">
            {applications.length}
          </div>
          <div className="text-sm text-muted-foreground">Total Applications</div>
        </div>
        <div className="jobzy-card p-4">
          <div className="text-2xl font-bold text-accent">
            {activeApplications.length}
          </div>
          <div className="text-sm text-muted-foreground">Active</div>
        </div>
        <div className="jobzy-card p-4">
          <div className="text-2xl font-bold text-emerald-500">
            {applications.filter((app) => app.status === "ACCEPTED").length}
          </div>
          <div className="text-sm text-muted-foreground">Accepted</div>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {applications.length === 0 ? (
          <div className="jobzy-card p-8 text-center">
            <p className="text-muted-foreground mb-4">
              You haven't applied to any jobs yet.
            </p>
            <Button variant="accent">Browse Jobs</Button>
          </div>
        ) : (
          applications.map((application) => {
            const config = statusConfig[application.status as ApplicationStatus];
            const Icon = config?.icon || Send;

            return (
              <div
                key={application.id}
                className="jobzy-card p-5 hover:border-accent/30 transition-colors"
              >
                <div className="flex items-start gap-4">
                  {/* Job Logo/Icon */}
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-6 h-6 text-muted-foreground" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground line-clamp-1">
                          {application.job?.title || "Job Position"}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {application.job?.company || "Company"}
                        </p>
                      </div>

                      {/* Status Badge */}
                      <Badge
                        variant="outline"
                        className={cn("gap-1.5", config?.color)}
                      >
                        <Icon className="w-3 h-3" />
                        {config?.label || application.status}
                      </Badge>
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        Applied {new Date(application.appliedAt).toLocaleDateString()}
                      </span>
                      {application.notes && (
                        <span className="flex items-center gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5" />
                          Notes available
                        </span>
                      )}
                    </div>

                    {/* Notes */}
                    {application.notes && (
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {application.notes}
                      </p>
                    )}

                    {/* Cover Letter */}
                    {application.coverLetter && (
                      <div className="mt-2 p-3 bg-muted/30 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">
                          Cover Letter:
                        </p>
                        <p className="text-sm text-foreground line-clamp-2">
                          {application.coverLetter}
                        </p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border">
                      {application.job?.applyUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1.5"
                          onClick={() => window.open(application.job?.applyUrl, '_blank')}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View Job
                        </Button>
                      )}
                      {(application.status === "PENDING" ||
                        application.status === "SUBMITTED") && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => handleWithdraw(application.id)}
                          >
                            Withdraw
                          </Button>
                        )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
