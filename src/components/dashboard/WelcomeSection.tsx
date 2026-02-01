import { Button } from "@/components/ui/button";
import { FileText, Target, Sparkles, ArrowRight } from "lucide-react";

export function WelcomeSection() {
  return (
    <div className="px-6 py-8 bg-gradient-to-br from-accent/5 via-transparent to-transparent border-b border-border">
      <div className="max-w-4xl">
        <div className="flex items-center gap-2 text-accent mb-2">
          <Sparkles className="w-5 h-5" />
          <span className="text-sm font-medium">Welcome back</span>
        </div>

        <h1 className="font-display text-3xl font-semibold text-foreground mb-2">
          Find Your Next Opportunity
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Discover jobs matched to your skills and experience. Upload your CV to
          unlock personalized fit scores and smart recommendations.
        </p>

        <div className="flex flex-wrap gap-3 mt-6">
          <Button variant="accent" className="gap-2">
            <FileText className="w-4 h-4" />
            Upload CV
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button variant="outline" className="gap-2">
            <Target className="w-4 h-4" />
            View Matches
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="flex flex-wrap gap-6 mt-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <span className="text-lg font-semibold text-accent">24</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">New Matches</p>
              <p className="text-xs text-muted-foreground">Since yesterday</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <span className="text-lg font-semibold text-emerald-500">8</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Applications
              </p>
              <p className="text-xs text-muted-foreground">In progress</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <span className="text-lg font-semibold text-amber-500">3</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Interviews</p>
              <p className="text-xs text-muted-foreground">Scheduled</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
