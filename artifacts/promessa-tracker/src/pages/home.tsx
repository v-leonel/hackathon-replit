import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, BarChart3, Scale, ShieldCheck, Users } from "lucide-react";
import { useListPoliticians } from "@workspace/api-client-react";
import { PoliticianCard } from "@/components/PoliticianCard";
import { PoliticianFilters } from "@/components/PoliticianFilters";
import { usePoliticianFilters } from "@/hooks/use-politician-filters";

export default function Home() {
  const { data: politicians, isLoading } = useListPoliticians();
  const { filters, setFilters, filtered, options, hasActiveFilters, clear } =
    usePoliticianFilters(politicians);

  return (
    <Layout>
      <section className="w-full">
        <div className="container max-w-screen-xl mx-auto flex flex-col items-center text-center py-24 md:py-36 px-4">
          <div className="max-w-3xl space-y-7 animate-slide-up">
            <div className="inline-flex items-center rounded-full border border-border/70 bg-muted/40 px-3.5 py-1.5 text-sm font-medium text-muted-foreground">
              <ShieldCheck className="mr-2 h-4 w-4 text-primary" />
              Portal de Transparência Cidadã
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-foreground">
              A democracia não termina <br className="hidden md:block"/>
              <span className="text-primary">na urna.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Monitore e cobre as promessas de campanha dos seus representantes.
              Dados reais, evidências concretas e análise impulsionada por inteligência artificial para uma política mais transparente.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8">
                Ver Promessas
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-12 px-8" asChild>
                <Link href="/comparar">Comparar Políticos</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="container max-w-5xl mx-auto py-16 md:py-24 px-4">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex flex-col items-start text-left space-y-3 rounded-xl border border-border/70 bg-card p-7 transition-colors hover:border-border animate-slide-up stagger-1">
            <div className="h-11 w-11 rounded-md bg-primary/10 flex items-center justify-center text-primary">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Índice de Confiabilidade</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Métrica calculada com base no histórico de cumprimento de promessas de cada político.
            </p>
          </div>
          <div className="flex flex-col items-start text-left space-y-3 rounded-xl border border-border/70 bg-card p-7 transition-colors hover:border-border animate-slide-up stagger-2">
            <div className="h-11 w-11 rounded-md bg-primary/10 flex items-center justify-center text-primary">
              <Scale className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Comparação Direta</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Compare diferentes candidatos lado a lado e veja quem realmente entrega o que promete.
            </p>
          </div>
          <div className="flex flex-col items-start text-left space-y-3 rounded-xl border border-border/70 bg-card p-7 transition-colors hover:border-border animate-slide-up stagger-3">
            <div className="h-11 w-11 rounded-md bg-primary/10 flex items-center justify-center text-primary">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Análise por IA</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Nossa inteligência artificial analisa textos de promessas e busca evidências automaticamente.
            </p>
          </div>
        </div>
      </section>

      {/* Politicians List */}
      <section className="container max-w-screen-xl mx-auto pb-16 md:pb-24 px-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Políticos monitorados</h2>
            <p className="text-muted-foreground mt-1">
              Siga os representantes que você quer acompanhar de perto.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/meus-politicos">
              <Users className="mr-2 h-4 w-4" />
              Meus políticos
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-56 w-full rounded-lg" />
            ))}
          </div>
        ) : !politicians || politicians.length === 0 ? (
          <p className="text-muted-foreground text-center py-12">Nenhum político disponível no momento.</p>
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
      </section>
    </Layout>
  );
}
