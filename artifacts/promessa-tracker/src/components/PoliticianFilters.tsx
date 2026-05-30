import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X } from "lucide-react";
import type {
  PoliticianFilterState,
} from "@/hooks/use-politician-filters";

interface PoliticianFiltersProps {
  filters: PoliticianFilterState;
  setFilters: React.Dispatch<React.SetStateAction<PoliticianFilterState>>;
  options: {
    parties: string[];
    states: string[];
    roles: string[];
  };
  hasActiveFilters: boolean;
  clear: () => void;
  orientation?: "horizontal" | "vertical";
}

export function PoliticianFilters({
  filters,
  setFilters,
  options,
  hasActiveFilters,
  clear,
  orientation = "horizontal",
}: PoliticianFiltersProps) {
  const vertical = orientation === "vertical";
  const triggerClass = vertical ? "bg-background w-full" : "bg-background";

  return (
    <div
      className={
        vertical
          ? "flex flex-col gap-3"
          : "flex flex-col gap-3 rounded-xl border border-border/60 bg-muted/25 p-4 sm:flex-row sm:flex-wrap sm:items-center"
      }
    >
      <div className={vertical ? "relative" : "relative flex-1 min-w-[200px]"}>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar por nome, cargo, partido..."
          className="bg-background pl-9"
          value={filters.search}
          onChange={(e) =>
            setFilters((f) => ({ ...f, search: e.target.value }))
          }
        />
      </div>

      <Select
        value={filters.role}
        onValueChange={(v) => setFilters((f) => ({ ...f, role: v }))}
      >
        <SelectTrigger className={vertical ? triggerClass : "bg-background sm:w-[170px]"}>
          <SelectValue placeholder="Cargo" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os cargos</SelectItem>
          {options.roles.map((role) => (
            <SelectItem key={role} value={role}>
              {role}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.party}
        onValueChange={(v) => setFilters((f) => ({ ...f, party: v }))}
      >
        <SelectTrigger className={vertical ? triggerClass : "bg-background sm:w-[150px]"}>
          <SelectValue placeholder="Partido" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os partidos</SelectItem>
          {options.parties.map((party) => (
            <SelectItem key={party} value={party}>
              {party}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.state}
        onValueChange={(v) => setFilters((f) => ({ ...f, state: v }))}
      >
        <SelectTrigger className={vertical ? triggerClass : "bg-background sm:w-[130px]"}>
          <SelectValue placeholder="Estado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os estados</SelectItem>
          {options.states.map((state) => (
            <SelectItem key={state} value={state}>
              {state}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clear}
          className={
            vertical
              ? "w-full text-muted-foreground hover:text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }
        >
          <X className="mr-1 h-4 w-4" />
          Limpar
        </Button>
      )}
    </div>
  );
}
