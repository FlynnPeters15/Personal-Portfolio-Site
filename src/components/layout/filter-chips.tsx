import { useSearchFilter, FILTER_OPTIONS, type FilterChip } from "@/contexts/search-filter-context";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function FilterChips({ className }: { className?: string }) {
  const { selectedFilters, toggleFilter } = useSearchFilter();
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {FILTER_OPTIONS.map((chip) => {
        const isSelected = selectedFilters.includes(chip);
        return (
          <Badge
            key={chip}
            variant={isSelected ? "default" : "outline"}
            className="cursor-pointer transition-colors"
            onClick={() => toggleFilter(chip)}
          >
            {chip}
          </Badge>
        );
      })}
    </div>
  );
}
