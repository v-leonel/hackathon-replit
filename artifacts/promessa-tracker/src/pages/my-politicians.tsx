import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, HeartOff } from "lucide-react";
import { useMemo } from "react";
import { useListPoliticians } from "@workspace/api-client-react";
import { PoliticianCard } from "@/components/PoliticianCard";
import { PoliticianFilters } from "@/components/PoliticianFilters";
import { usePoliticianFilters } from "@/hooks/use-politician-filters";
import { useFollowedPoliticians } from "@/hooks/use-followed-politicians";

export default function MyPoliticians() {
  const { data: politicians, isLoading } = useListPoliticians();
  const { followedIds } = useFollowedPoliticians();

  const followed = useMemo(
    () => (politicians ?? []).filter((p) => followedIds.includes(p.id)),
    [politicians, followedIds],
  );
  const { filters, setFilters, filtered, options, hasActiveFilters, clear } =
    usePoliticianFilters(followed);

  return (
    <Layout>
      <div className="container max-w-screen-xl mx-auto py-10 md:py-16 px-4 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Meus políticos</h1>
          <p className="text-muted-foreground mt-2">
            Os representantes que você segue. Acompanhe o progresso das promessas que importam para você.
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-56 w-full rounded-lg" />
            ))}
          </div>
        ) : followed.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card/50 py-16 px-4 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <HeartOff className="h-7 w-7" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Você ainda não segue ninguém</h2>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              Siga políticos a partir da página inicial ou do perfil de cada representante para vê-los aqui.
            </p>
            <Button asChild className="mt-6">
              <Link href="/">
                Explorar políticos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <PoliticianFilters
              filters={filters}
              setFilters={setFilters}
              options={options}
              hasActiveFilters={hasActiveFilters}
              clear={clear}
            />
            {filtered.length === 0 ? (
              <p className="text-muted-foreground text-center py-12">
                Nenhum político encontrado com os filtros selecionados.
              </p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((p) => (
                  <PoliticianCard key={p.id} politician={p} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
