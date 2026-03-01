import * as React from "react";

export type FilterChip = (typeof FILTER_OPTIONS)[number];

export const FILTER_OPTIONS = [
  "Finance",
  "Data Science",
  "Risk/Regulation",
  "Python",
  "SQL",
  "Dashboards",
  "Quant",
] as const;

interface SearchFilterState {
  searchQuery: string;
  selectedFilters: FilterChip[];
  setSearchQuery: (q: string) => void;
  setSelectedFilters: (f: FilterChip[] | ((prev: FilterChip[]) => FilterChip[])) => void;
  toggleFilter: (f: FilterChip) => void;
}

const SearchFilterContext = React.createContext<SearchFilterState | null>(null);

export function SearchFilterProvider({ children }: { children: React.ReactNode }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedFilters, setSelectedFilters] = React.useState<FilterChip[]>([]);

  const toggleFilter = React.useCallback((f: FilterChip) => {
    setSelectedFilters((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]
    );
  }, []);

  const value: SearchFilterState = {
    searchQuery,
    selectedFilters,
    setSearchQuery,
    setSelectedFilters,
    toggleFilter,
  };

  return (
    <SearchFilterContext.Provider value={value}>
      {children}
    </SearchFilterContext.Provider>
  );
}

export function useSearchFilter() {
  const ctx = React.useContext(SearchFilterContext);
  if (!ctx) throw new Error("useSearchFilter must be used within SearchFilterProvider");
  return ctx;
}
