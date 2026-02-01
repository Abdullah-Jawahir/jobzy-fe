import { useState } from "react";
import { Button } from "@/components/ui/button";
import { JobCard } from "./JobCard";
import { FilterSidebar } from "./FilterSidebar";
import { mockJobs } from "@/data/mockJobs";
import { cn } from "@/lib/utils";
import { SlidersHorizontal, Grid3X3, List, TrendingUp } from "lucide-react";

type ViewMode = "grid" | "list";
type SortOption = "recent" | "fit" | "salary";

export function JobDiscovery() {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [sortBy, setSortBy] = useState<SortOption>("fit");
  const [showFilters, setShowFilters] = useState(true);

  const sortedJobs = [...mockJobs].sort((a, b) => {
    if (sortBy === "fit") {
      return (b.fitScore || 0) - (a.fitScore || 0);
    }
    return 0;
  });

  return (
    <div className="flex h-full">
      {/* Filters */}
      {showFilters && <FilterSidebar />}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="px-6 py-4 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "gap-1.5",
                  showFilters && "bg-accent/10 border-accent text-accent"
                )}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>

              <div className="h-5 w-px bg-border" />

              <span className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  {sortedJobs.length}
                </span>{" "}
                jobs found
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Sort */}
              <div className="flex items-center gap-1.5 text-sm">
                <span className="text-muted-foreground">Sort:</span>
                <div className="flex bg-muted rounded-lg p-0.5">
                  <button
                    onClick={() => setSortBy("fit")}
                    className={cn(
                      "px-2.5 py-1 text-xs font-medium rounded-md transition-all",
                      sortBy === "fit"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Best Match
                  </button>
                  <button
                    onClick={() => setSortBy("recent")}
                    className={cn(
                      "px-2.5 py-1 text-xs font-medium rounded-md transition-all",
                      sortBy === "recent"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Recent
                  </button>
                  <button
                    onClick={() => setSortBy("salary")}
                    className={cn(
                      "px-2.5 py-1 text-xs font-medium rounded-md transition-all",
                      sortBy === "salary"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Salary
                  </button>
                </div>
              </div>

              <div className="h-5 w-px bg-border" />

              {/* View Mode */}
              <div className="flex bg-muted rounded-lg p-0.5">
                <button
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "p-1.5 rounded-md transition-all",
                    viewMode === "list"
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "p-1.5 rounded-md transition-all",
                    viewMode === "grid"
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Jobs List */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          <div
            className={cn(
              "gap-4",
              viewMode === "grid"
                ? "grid grid-cols-1 lg:grid-cols-2"
                : "flex flex-col"
            )}
          >
            {sortedJobs.map((job, index) => (
              <JobCard
                key={job.id}
                job={job}
                className="animate-fade-up opacity-0"
                style={{
                  animationDelay: `${index * 0.05}s`,
                  animationFillMode: "forwards",
                }}
              />
            ))}
          </div>

          {/* Load More */}
          <div className="mt-8 flex justify-center">
            <Button variant="outline" size="lg" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Load More Jobs
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
