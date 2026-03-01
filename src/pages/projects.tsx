import { useMemo } from "react";
import { Link } from "react-router-dom";
import { projects } from "@/data/portfolio";
import { useSearchFilter } from "@/contexts/search-filter-context";
import { ProjectCard } from "@/components/shared/project-card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";

export function Projects() {
  const { searchQuery, selectedFilters } = useSearchFilter();

  const filtered = useMemo(() => {
    let list = [...projects];
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.stack.some((s) => s.toLowerCase().includes(q))
      );
    }
    if (selectedFilters.length > 0) {
      const set = new Set(selectedFilters);
      list = list.filter(
        (p) =>
          p.tags.some((t) => set.has(t as (typeof selectedFilters)[number])) ||
          p.stack.some((s) => set.has(s as (typeof selectedFilters)[number]))
      );
    }
    return list;
  }, [searchQuery, selectedFilters]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-8">
      <section className="stagger space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Projects</h1>
          <p className="text-muted-foreground mt-1">Filter by tags and stack above.</p>
        </div>
        {filtered.length === 0 ? (
          <EmptyState
            title="No projects match"
            description="Try adjusting search or filters."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
