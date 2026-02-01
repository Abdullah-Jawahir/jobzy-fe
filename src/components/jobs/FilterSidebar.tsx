import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { ChevronDown, RotateCcw } from "lucide-react";

interface FilterSection {
  title: string;
  options: { id: string; label: string; count?: number }[];
}

const jobTypes: FilterSection = {
  title: "Job Type",
  options: [
    { id: "full-time", label: "Full-time", count: 842 },
    { id: "part-time", label: "Part-time", count: 156 },
    { id: "contract", label: "Contract", count: 234 },
    { id: "remote", label: "Remote", count: 567 },
  ],
};

const experienceLevels: FilterSection = {
  title: "Experience Level",
  options: [
    { id: "entry", label: "Entry Level", count: 312 },
    { id: "mid", label: "Mid Level", count: 456 },
    { id: "senior", label: "Senior Level", count: 289 },
    { id: "lead", label: "Lead / Manager", count: 145 },
  ],
};

const locations: FilterSection = {
  title: "Location",
  options: [
    { id: "us", label: "United States", count: 678 },
    { id: "uk", label: "United Kingdom", count: 234 },
    { id: "eu", label: "Europe", count: 345 },
    { id: "remote-global", label: "Remote (Global)", count: 456 },
  ],
};

function FilterSectionComponent({
  section,
  selectedIds,
  onToggle,
}: {
  section: FilterSection;
  selectedIds: string[];
  onToggle: (id: string) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="border-b border-border pb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full py-2 text-sm font-medium text-foreground hover:text-accent transition-colors"
      >
        {section.title}
        <ChevronDown
          className={cn(
            "w-4 h-4 text-muted-foreground transition-transform duration-200",
            isExpanded ? "rotate-180" : ""
          )}
        />
      </button>

      <div
        className={cn(
          "space-y-2 overflow-hidden transition-all duration-200",
          isExpanded ? "mt-2 max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        {section.options.map((option) => (
          <div key={option.id} className="flex items-center gap-2">
            <Checkbox
              id={option.id}
              checked={selectedIds.includes(option.id)}
              onCheckedChange={() => onToggle(option.id)}
              className="border-border data-[state=checked]:bg-accent data-[state=checked]:border-accent"
            />
            <Label
              htmlFor={option.id}
              className="flex-1 text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
            >
              {option.label}
            </Label>
            {option.count && (
              <span className="text-xs text-muted-foreground font-mono">
                {option.count}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function FilterSidebar() {
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [salaryRange, setSalaryRange] = useState([50, 200]);
  const [fitScoreMin, setFitScoreMin] = useState([70]);

  const toggleFilter = (
    id: string,
    selected: string[],
    setSelected: (ids: string[]) => void
  ) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((s) => s !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const activeFiltersCount =
    selectedJobTypes.length +
    selectedExperience.length +
    selectedLocations.length;

  const resetFilters = () => {
    setSelectedJobTypes([]);
    setSelectedExperience([]);
    setSelectedLocations([]);
    setSalaryRange([50, 200]);
    setFitScoreMin([70]);
  };

  return (
    <aside className="w-72 flex-shrink-0 bg-card border-r border-border p-5 overflow-y-auto scrollbar-thin">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-semibold text-foreground">Filters</h2>
        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="h-7 text-xs text-muted-foreground hover:text-foreground gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </Button>
        )}
      </div>

      {/* Fit Score */}
      <div className="border-b border-border pb-4 mb-4">
        <h3 className="text-sm font-medium text-foreground mb-3">
          Minimum Fit Score
        </h3>
        <Slider
          value={fitScoreMin}
          onValueChange={setFitScoreMin}
          max={100}
          min={0}
          step={5}
          className="[&_[role=slider]]:bg-accent [&_[role=slider]]:border-accent"
        />
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>Any</span>
          <span className="font-medium text-accent">{fitScoreMin[0]}%+</span>
        </div>
      </div>

      {/* Salary Range */}
      <div className="border-b border-border pb-4 mb-4">
        <h3 className="text-sm font-medium text-foreground mb-3">
          Salary Range
        </h3>
        <Slider
          value={salaryRange}
          onValueChange={setSalaryRange}
          max={300}
          min={0}
          step={10}
          className="[&_[role=slider]]:bg-accent [&_[role=slider]]:border-accent"
        />
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>${salaryRange[0]}k</span>
          <span>${salaryRange[1]}k+</span>
        </div>
      </div>

      {/* Filter Sections */}
      <div className="space-y-4">
        <FilterSectionComponent
          section={jobTypes}
          selectedIds={selectedJobTypes}
          onToggle={(id) =>
            toggleFilter(id, selectedJobTypes, setSelectedJobTypes)
          }
        />

        <FilterSectionComponent
          section={experienceLevels}
          selectedIds={selectedExperience}
          onToggle={(id) =>
            toggleFilter(id, selectedExperience, setSelectedExperience)
          }
        />

        <FilterSectionComponent
          section={locations}
          selectedIds={selectedLocations}
          onToggle={(id) =>
            toggleFilter(id, selectedLocations, setSelectedLocations)
          }
        />
      </div>
    </aside>
  );
}
