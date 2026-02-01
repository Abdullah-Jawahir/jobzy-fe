import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Building2, Bookmark, ExternalLink } from "lucide-react";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: string;
  postedAt: string;
  logo?: string;
  skills: string[];
  fitScore?: number;
  description: string;
}

interface JobCardProps {
  job: Job;
  className?: string;
  style?: React.CSSProperties;
}

function getFitScoreClass(score: number) {
  if (score >= 85) return "fit-score-excellent";
  if (score >= 70) return "fit-score-good";
  return "fit-score-fair";
}

function getFitScoreLabel(score: number) {
  if (score >= 85) return "Excellent Match";
  if (score >= 70) return "Good Match";
  return "Fair Match";
}

export function JobCard({ job, className, style }: JobCardProps) {
  return (
    <article
      className={cn(
        "jobzy-card p-5 group cursor-pointer relative",
        className
      )}
      style={style}
    >
      <div className="flex items-start gap-4">
        {/* Company Logo */}
        <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
          {job.logo ? (
            <img
              src={job.logo}
              alt={job.company}
              className="w-full h-full object-cover"
            />
          ) : (
            <Building2 className="w-6 h-6 text-muted-foreground" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-1">
                {job.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-0.5">
                {job.company}
              </p>
            </div>

            {/* Fit Score & Time */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-xs text-muted-foreground font-mono">
                {job.postedAt}
              </span>
              {job.fitScore && (
                <div
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-semibold",
                    getFitScoreClass(job.fitScore)
                  )}
                >
                  {job.fitScore}%
                </div>
              )}
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {job.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {job.type}
            </span>
            {job.salary && (
              <span className="text-foreground font-medium">{job.salary}</span>
            )}
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {job.skills.slice(0, 4).map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="text-xs font-normal"
              >
                {skill}
              </Badge>
            ))}
            {job.skills.length > 4 && (
              <Badge variant="secondary" className="text-xs font-normal">
                +{job.skills.length - 4}
              </Badge>
            )}
          </div>

          {/* Description Preview */}
          <p className="text-sm text-muted-foreground mt-3 line-clamp-2">
            {job.description}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
            <Button variant="accent" size="sm" className="gap-1.5">
              <ExternalLink className="w-3.5 h-3.5" />
              View Details
            </Button>
            <Button variant="ghost" size="sm">
              Quick Apply
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="ml-auto text-muted-foreground hover:text-accent"
            >
              <Bookmark className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

    </article>
  );
}
