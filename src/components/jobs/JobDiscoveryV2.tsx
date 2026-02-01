import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { JobCard } from "./JobCard";
import { FilterSidebarV2 } from "./FilterSidebarV2";
import jobService from "@/services/jobService";
import { cn } from "@/lib/utils";
import { SlidersHorizontal, Grid3X3, List, TrendingUp, Loader2 } from "lucide-react";
import type { Job } from "@/types/job";

type ViewMode = "grid" | "list";
type SortOption = "recent" | "fit" | "salary";

interface Filters {
  location?: string;
  type?: string;
  experienceLevel?: string;
  remote?: boolean;
}

export function JobDiscoveryV2() {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [showFilters, setShowFilters] = useState(true);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filters, setFilters] = useState<Filters>({});

  useEffect(() => {
    loadJobs();
  }, [currentPage, filters]);

  const loadJobs = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await jobService.getAllJobs({
        page: currentPage,
        size: 20,
        ...filters,
      });

      if (response.success) {
        setJobs(response.data.content);
        setTotalPages(response.data.totalPages);
      }
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Failed to load jobs');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (newFilters: Filters) => {
    setFilters(newFilters);
    setCurrentPage(0);
  };

  const sortedJobs = [...jobs].sort((a, b) => {
    if (sortBy === "fit" && a.fitScore && b.fitScore) {
      return b.fitScore - a.fitScore;
    }
    if (sortBy === "recent") {
      return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
    }
    return 0;
  });

  return (
    <div className="flex h-full">
      {/* Filters */}
      {showFilters && <FilterSidebarV2 onFilterChange={handleFilterChange} />}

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
                  {jobs.length}
                </span>{" "}
                jobs found
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Sort */}
              <div className="flex items-center gap-1.5 text-sm">
                <span className="text-muted-foreground">Sort:</span>
                <Button
                  variant={sortBy === "recent" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setSortBy("recent")}
                  className="h-8 px-3"
                >
                  Recent
                </Button>
                <Button
                  variant={sortBy === "fit" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setSortBy("fit")}
                  className="h-8 px-3 gap-1.5"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  Best Fit
                </Button>
              </div>

              <div className="h-5 w-px bg-border" />

              {/* View Toggle */}
              <div className="flex items-center gap-0.5 p-0.5 bg-muted/50 rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "h-8 w-8 p-0",
                    viewMode === "list" && "bg-background shadow-sm"
                  )}
                >
                  <List className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "h-8 w-8 p-0",
                    viewMode === "grid" && "bg-background shadow-sm"
                  )}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Jobs List */}
        <div className="flex-1 overflow-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <p className="text-red-500 mb-2">{error}</p>
                <Button onClick={loadJobs} variant="outline">
                  Try Again
                </Button>
              </div>
            </div>
          ) : (
            <div
              className={cn(
                "p-6",
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 gap-4"
                  : "space-y-4"
              )}
            >
              {sortedJobs.map((job) => (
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

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 py-6">
              <Button
                variant="outline"
                onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                disabled={currentPage === 0 || isLoading}
              >
                Previous
              </Button>
              <span className="flex items-center px-4 text-sm text-muted-foreground">
                Page {currentPage + 1} of {totalPages}
              </span>
              <Button
                variant="outline"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages - 1, p + 1))
                }
                disabled={currentPage === totalPages - 1 || isLoading}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
