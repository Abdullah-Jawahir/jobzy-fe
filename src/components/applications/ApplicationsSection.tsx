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
} from "lucide-react";

type ApplicationStatus =
  | "applied"
  | "reviewing"
  | "interview"
  | "offer"
  | "rejected";

interface Application {
  id: string;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: ApplicationStatus;
  lastUpdate: string;
  notes?: string;
}

const applications: Application[] = [
  {
    id: "1",
    jobTitle: "Senior Frontend Engineer",
    company: "Stripe",
    appliedDate: "Jan 8, 2024",
    status: "interview",
    lastUpdate: "Interview scheduled for Jan 15",
    notes: "2nd round technical interview",
  },
  {
    id: "2",
    jobTitle: "Full Stack Developer",
    company: "Vercel",
    appliedDate: "Jan 6, 2024",
    status: "reviewing",
    lastUpdate: "Application under review",
  },
  {
    id: "3",
    jobTitle: "Product Designer",
    company: "Figma",
    appliedDate: "Jan 4, 2024",
    status: "applied",
    lastUpdate: "Application submitted",
  },
  {
    id: "4",
    jobTitle: "Backend Engineer",
    company: "Linear",
    appliedDate: "Dec 28, 2023",
    status: "rejected",
    lastUpdate: "Position filled",
  },
];

const statusConfig: Record<
  ApplicationStatus,
  { label: string; color: string; icon: React.ElementType }
> = {
  applied: {
    label: "Applied",
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    icon: Send,
  },
  reviewing: {
    label: "In Review",
    color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    icon: Clock,
  },
  interview: {
    label: "Interview",
    color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    icon: Calendar,
  },
  offer: {
    label: "Offer",
    color: "bg-accent/10 text-accent border-accent/20",
    icon: CheckCircle2,
  },
  rejected: {
    label: "Closed",
    color: "bg-muted text-muted-foreground border-border",
    icon: XCircle,
  },
};

export function ApplicationsSection() {
  const activeApplications = applications.filter(
    (app) => app.status !== "rejected"
  );
  const closedApplications = applications.filter(
    (app) => app.status === "rejected"
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-accent mb-2">
          <Send className="w-5 h-5" />
          <span className="text-sm font-medium">Application Tracker</span>
        </div>
        <h1 className="font-display text-2xl font-semibold text-foreground mb-2">
          Your Applications
        </h1>
        <p className="text-muted-foreground">
          Track the status of your job applications
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="jobzy-card p-4 text-center">
          <div className="text-2xl font-bold text-foreground">
            {applications.length}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Total</p>
        </div>
        <div className="jobzy-card p-4 text-center">
          <div className="text-2xl font-bold text-amber-500">
            {applications.filter((a) => a.status === "reviewing").length}
          </div>
          <p className="text-xs text-muted-foreground mt-1">In Review</p>
        </div>
        <div className="jobzy-card p-4 text-center">
          <div className="text-2xl font-bold text-emerald-500">
            {applications.filter((a) => a.status === "interview").length}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Interviews</p>
        </div>
        <div className="jobzy-card p-4 text-center">
          <div className="text-2xl font-bold text-accent">
            {applications.filter((a) => a.status === "offer").length}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Offers</p>
        </div>
      </div>

      {/* Active Applications */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Active Applications
        </h2>
        <div className="space-y-3">
          {activeApplications.map((app, index) => {
            const status = statusConfig[app.status];
            const StatusIcon = status.icon;

            return (
              <div
                key={app.id}
                className="jobzy-card p-5 animate-fade-up opacity-0"
                style={{
                  animationDelay: `${index * 0.05}s`,
                  animationFillMode: "forwards",
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">
                        {app.jobTitle}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {app.company}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <Badge
                          className={cn(
                            "gap-1 text-xs font-medium border",
                            status.color
                          )}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </Badge>
                        <span className="text-xs text-muted-foreground font-mono">
                          Applied {app.appliedDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon-sm">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Status Update */}
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      Latest update:
                    </span>{" "}
                    {app.lastUpdate}
                  </p>
                  {app.notes && (
                    <p className="text-sm text-accent mt-1">{app.notes}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Closed Applications */}
      {closedApplications.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Closed Applications
          </h2>
          <div className="space-y-3 opacity-60">
            {closedApplications.map((app) => {
              const status = statusConfig[app.status];
              const StatusIcon = status.icon;

              return (
                <div key={app.id} className="jobzy-card p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">
                        {app.jobTitle}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {app.company}
                      </p>
                    </div>
                    <Badge
                      className={cn(
                        "gap-1 text-xs font-medium border",
                        status.color
                      )}
                    >
                      <StatusIcon className="w-3 h-3" />
                      {status.label}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
