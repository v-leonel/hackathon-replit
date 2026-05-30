import { useEffect, useMemo, useState } from "react";
import type { Politician } from "@workspace/api-client-react";

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export interface PoliticianFilterState {
  search: string;
  party: string;
  state: string;
  role: string;
}

const DEFAULT_FILTERS: PoliticianFilterState = {
  search: "",
  party: "all",
  state: "all",
  role: "all",
};

function uniqueSorted(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
}

export function usePoliticianFilters(politicians: Politician[] | undefined) {
  const [filters, setFilters] = useState<PoliticianFilterState>(DEFAULT_FILTERS);

  const list = useMemo(() => politicians ?? [], [politicians]);

  const options = useMemo(
    () => ({
      parties: uniqueSorted(list.map((p) => p.party)),
      states: uniqueSorted(list.map((p) => p.state)),
      roles: uniqueSorted(list.map((p) => p.role)),
    }),
    [list],
  );

  useEffect(() => {
    setFilters((f) => {
      const next: PoliticianFilterState = {
        ...f,
        party: options.parties.includes(f.party) ? f.party : "all",
        state: options.states.includes(f.state) ? f.state : "all",
        role: options.roles.includes(f.role) ? f.role : "all",
      };
      if (
        next.party === f.party &&
        next.state === f.state &&
        next.role === f.role
      ) {
        return f;
      }
      return next;
    });
  }, [options]);

  const filtered = useMemo(() => {
    const q = normalize(filters.search.trim());
    return list.filter((p) => {
      const matchSearch =
        !q ||
        normalize(p.name).includes(q) ||
        normalize(p.role).includes(q) ||
        normalize(p.party).includes(q) ||
        normalize(p.state).includes(q);
      const matchParty = filters.party === "all" || p.party === filters.party;
      const matchState = filters.state === "all" || p.state === filters.state;
      const matchRole = filters.role === "all" || p.role === filters.role;
      return matchSearch && matchParty && matchState && matchRole;
    });
  }, [list, filters]);

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.party !== "all" ||
    filters.state !== "all" ||
    filters.role !== "all";

  const clear = () => setFilters(DEFAULT_FILTERS);

  return { filters, setFilters, filtered, options, hasActiveFilters, clear };
}
