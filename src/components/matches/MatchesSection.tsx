import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  Target,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Building2,
  MapPin,
} from "lucide-react";

const topMatches = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    company: "Stripe",
    location: "San Francisco, CA",
    salary: "$180k - $250k",
    fitScore: 94,
    matchReasons: [
      "5+ years React experience",
      "TypeScript expertise",
      "Fintech background",
    ],
  },
  {
    id: "2",
    title: "Full Stack Developer",
    company: "Vercel",
    location: "New York, NY",
    salary: "$160k - $230k",
    fitScore: 91,
    matchReasons: [
      "Next.js proficiency",
      "Strong frontend skills",
      "Cloud experience",
    ],
  },
  {
    id: "3",
    title: "Product Designer",
    company: "Figma",
    location: "Remote",
    salary: "$140k - $200k",
    fitScore: 87,
    matchReasons: [
      "Design systems expertise",
      "User research experience",
      "Prototyping skills",
    ],
  },
];

function getFitScoreColor(score: number) {
  if (score >= 90) return "text-emerald-500";
  if (score >= 80) return "text-accent";
  return "text-amber-500";
}

function getFitScoreProgress(score: number) {
  if (score >= 90) return "bg-emerald-500";
  if (score >= 80) return "bg-accent";
  return "bg-amber-500";
}

export function MatchesSection() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-accent mb-2">
          <Target className="w-5 h-5" />
          <span className="text-sm font-medium">AI-Powered Matching</span>
        </div>
        <h1 className="font-display text-2xl font-semibold text-foreground mb-2">
          Your Top Job Matches
        </h1>
        <p className="text-muted-foreground">
          Based on your skills, experience, and preferences
        </p>
      </div>

      {/* Match Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="jobzy-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <span className="text-2xl font-bold text-emerald-500">12</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Excellent Matches
              </p>
              <p className="text-xs text-muted-foreground">90%+ fit score</p>
            </div>
          </div>
        </div>

        <div className="jobzy-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <span className="text-2xl font-bold text-accent">28</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Good Matches</p>
              <p className="text-xs text-muted-foreground">75-89% fit score</p>
            </div>
          </div>
        </div>

        <div className="jobzy-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">New Today</p>
              <p className="text-xs text-muted-foreground">7 new matches</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Matches */}
      <div className="space-y-4">
        {topMatches.map((match, index) => (
          <div
            key={match.id}
            className="jobzy-card p-6 animate-fade-up opacity-0"
            style={{
              animationDelay: `${index * 0.1}s`,
              animationFillMode: "forwards",
            }}
          >
            <div className="flex items-start gap-5">
              {/* Score */}
              <div className="text-center">
                <div
                  className={cn(
                    "text-3xl font-bold",
                    getFitScoreColor(match.fitScore)
                  )}
                >
                  {match.fitScore}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">Fit Score</p>
                <div className="w-16 h-1.5 rounded-full bg-muted mt-2 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      getFitScoreProgress(match.fitScore)
                    )}
                    style={{ width: `${match.fitScore}%` }}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {match.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-4 h-4" />
                        {match.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {match.location}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-foreground mt-2">
                      {match.salary}
                    </p>
                  </div>
                </div>

                {/* Match Reasons */}
                <div className="mt-4">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                    Why you match
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {match.matchReasons.map((reason) => (
                      <Badge
                        key={reason}
                        variant="secondary"
                        className="gap-1 text-xs"
                      >
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        {reason}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-5">
                  <Button variant="accent" size="sm" className="gap-1.5">
                    Review & Apply
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button variant="ghost" size="sm">
                    Not Interested
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="mt-8 text-center">
        <Button variant="outline" size="lg">
          View All Matches
        </Button>
      </div>
    </div>
  );
}
