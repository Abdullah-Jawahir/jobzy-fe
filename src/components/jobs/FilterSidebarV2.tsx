import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { ChevronDown, RotateCcw } from "lucide-react";

interface FilterSidebarV2Props {
  onFilterChange: (filters: {
    location?: string;
    type?: string;
    experienceLevel?: string;
    remote?: boolean;
  }) => void;
}

interface FilterSection {
  title: string;
  options: { id: string; label: string }[];
}

const jobTypes: FilterSection = {
  title: "Job Type",
  options: [
    { id: "FULL_TIME", label: "Full-time" },
    { id: "PART_TIME", label: "Part-time" },
    { id: "CONTRACT", label: "Contract" },
    { id: "REMOTE", label: "Remote" },
  ],
};

const experienceLevels: FilterSection = {
  title: "Experience Level",
  options: [
    { id: "ENTRY", label: "Entry Level" },
    { id: "MID", label: "Mid Level" },
    { id: "SENIOR", label: "Senior Level" },
    { id: "LEAD", label: "Lead / Manager" },
  ],
};

const locations: FilterSection = {
  title: "Location",
  options: [
    { id: "Remote", label: "Remote" },
    { id: "New York", label: "New York" },
    { id: "San Francisco", label: "San Francisco" },
    { id: "London", label: "London" },
    { id: "Amsterdam", label: "Amsterdam" },
  ],
};

function CollapsibleFilterSection({
  section,
  selected,
  onChange,
}: {
  section: FilterSection;
  selected: string[];
  onChange: (id: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-accent/5 transition-colors"
      >
        <h3 className="font-semibold text-sm">{section.title}</h3>
        <ChevronDown
          className={cn(
            "w-4 h-4 transition-transform text-muted-foreground",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <div className="px-6 pb-4 space-y-3">
          {section.options.map((option) => (
            <div key={option.id} className="flex items-center gap-2">
              <Checkbox
                id={option.id}
                checked={selected.includes(option.id)}
                onCheckedChange={() => onChange(option.id)}
              />
              <Label
                htmlFor={option.id}
                className="flex-1 text-sm font-normal cursor-pointer"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function FilterSidebarV2({ onFilterChange }: FilterSidebarV2Props) {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);

  const handleToggle = (
    id: string,
    selected: string[],
    setSelected: (value: string[]) => void
  ) => {
    const newSelected = selected.includes(id)
      ? selected.filter((item) => item !== id)
      : [...selected, id];
    setSelected(newSelected);
    updateFilters(newSelected, selectedExperience, selectedLocations);
  };

  const updateFilters = (
    types: string[],
    experience: string[],
    locations: string[]
  ) => {
    onFilterChange({
      type: types[0],
      experienceLevel: experience[0],
      location: locations[0],
      remote: types.includes("REMOTE"),
    });
  };

  const handleReset = () => {
    setSelectedTypes([]);
    setSelectedExperience([]);
    setSelectedLocations([]);
    onFilterChange({});
  };

  const hasActiveFilters =
    selectedTypes.length > 0 ||
    selectedExperience.length > 0 ||
    selectedLocations.length > 0;

  return (
    <aside className="w-80 border-r border-border bg-card/30 backdrop-blur-sm flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg">Filters</h2>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="gap-1.5 text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex-1 overflow-y-auto">
        <CollapsibleFilterSection
          section={jobTypes}
          selected={selectedTypes}
          onChange={(id) =>
            handleToggle(id, selectedTypes, setSelectedTypes)
          }
        />

        <CollapsibleFilterSection
          section={experienceLevels}
          selected={selectedExperience}
          onChange={(id) =>
            handleToggle(id, selectedExperience, setSelectedExperience)
          }
        />

        <CollapsibleFilterSection
          section={locations}
          selected={selectedLocations}
          onChange={(id) =>
            handleToggle(id, selectedLocations, setSelectedLocations)
          }
        />
      </div>
    </aside>
  );
}
