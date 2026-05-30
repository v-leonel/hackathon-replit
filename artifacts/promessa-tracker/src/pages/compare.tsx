import { useState, useMemo } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useListPoliticians, useComparePoliticians, getComparePoliticiansQueryKey } from "@workspace/api-client-react";
import { ArrowRight, Trophy, BarChart3, AlertCircle, Building2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { PoliticianFilters } from "@/components/PoliticianFilters";
import { usePoliticianFilters } from "@/hooks/use-politician-filters";

const CATEGORY_MAP: Record<string, string> = {
  educacao: "Educação",
  saude: "Saúde",
  seguranca: "Segurança",
  mobilidade: "Mobilidade",
  habitacao: "Habitação",
};

export default function Compare() {
  const { data: politicians, isLoading: loadingPols } = useListPoliticians();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const { filters, setFilters, filtered, options, hasActiveFilters, clear } =
    usePoliticianFilters(politicians);

  const idsParam = selectedIds.join(",");
  const { data: comparison, isLoading: loadingCompare, isFetching } = useComparePoliticians(
    { ids: idsParam },
    { query: { enabled: selectedIds.length > 1, queryKey: getComparePoliticiansQueryKey({ ids: idsParam }) } }
  );

  const handleToggle = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const chartData = useMemo(() => {
    if (!comparison) return [];
    
    // Transform byCategory for BarChart: { category: "Saúde", "Politico A": 80, "Politico B": 40 }
    const categories = Object.keys(CATEGORY_MAP);
    return categories.map(cat => {
      const dataPoint: any = { category: CATEGORY_MAP[cat] };
      comparison.forEach(c => {
        const catStat = c.stats.byCategory.find(b => b.category === cat);
        dataPoint[c.politician.name] = catStat ? catStat.score : 0;
      });
      return dataPoint;
    });
  }, [comparison]);

  // Colors for chart bars based on index
  const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"];

  return (
    <Layout>
      <div className="container max-w-screen-2xl mx-auto py-8 px-4 flex flex-col md:flex-row gap-8 animate-fade-in min-h-[calc(100vh-160px)]">
        
        {/* Sidebar Selector */}
        <Card className="w-full md:w-80 h-fit bg-card border-border shrink-0">
          <CardHeader className="border-b border-border/60 space-y-4">
            <div>
              <CardTitle>Selecionar Políticos</CardTitle>
              <CardDescription>Escolha 2 ou mais para comparar</CardDescription>
            </div>
            {!loadingPols && (
              <PoliticianFilters
                filters={filters}
                setFilters={setFilters}
                options={options}
                hasActiveFilters={hasActiveFilters}
                clear={clear}
                orientation="vertical"
              />
            )}
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[400px] md:h-[calc(100vh-300px)]">
              {loadingPols ? (
                <div className="p-4 text-center text-muted-foreground text-sm">Carregando...</div>
              ) : filtered.length === 0 ? (
                <div className="p-4 text-center text-muted-foreground text-sm">Nenhum político encontrado.</div>
              ) : (
                <div className="p-2 space-y-1">
                  {filtered.map(p => (
                    <div 
                      key={p.id} 
                      className={`flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors ${selectedIds.includes(p.id) ? 'bg-primary/10' : ''}`}
                      onClick={() => handleToggle(p.id)}
                    >
                      <Checkbox 
                        id={`pol-${p.id}`} 
                        checked={selectedIds.includes(p.id)}
                        onCheckedChange={() => handleToggle(p.id)}
                      />
                      <label htmlFor={`pol-${p.id}`} className="flex-1 cursor-pointer flex items-center gap-3">
                        <img src={p.photoUrl} alt="" className="w-8 h-8 rounded-full object-cover border" />
                        <div className="flex flex-col">
                          <span className="text-sm font-medium leading-none">{p.name}</span>
                          <span className="text-xs text-muted-foreground mt-1">{p.party} - {p.state}</span>
                        </div>
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Main Content Area */}
        <div className="flex-1 space-y-8">
          {selectedIds.length < 2 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-2xl bg-card/50 text-muted-foreground">
              <Trophy className="w-16 h-16 mb-4 text-muted/50" />
              <h2 className="text-xl font-semibold mb-2 text-foreground">Comparação de Desempenho</h2>
              <p className="max-w-md">Selecione pelo menos dois políticos na barra lateral para analisar lado a lado o cumprimento de promessas.</p>
            </div>
          ) : isFetching || !comparison ? (
            <div className="h-full flex flex-col items-center justify-center p-12">
              <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            </div>
          ) : (
            <>
              {/* Top Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {comparison.sort((a,b) => b.stats.reliabilityIndex - a.stats.reliabilityIndex).map((c, i) => (
                  <Card key={c.politician.id} className={`bg-card relative overflow-hidden ${i === 0 ? 'border-primary ring-1 ring-primary/30' : ''}`}>
                    {i === 0 && <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">1º LUGAR</div>}
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-4">
                        <img src={c.politician.photoUrl} alt="" className="w-16 h-16 rounded-full border-2 border-card shadow-md" />
                        <div>
                          <CardTitle className="text-xl">{c.politician.name}</CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1">
                            <Building2 className="w-3 h-3" /> {c.politician.party}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="text-center p-4 bg-muted/30 rounded-xl border border-border/60">
                        <div className="text-sm text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Índice Confiabilidade</div>
                        <div className={`text-5xl font-extrabold ${c.stats.reliabilityIndex > 70 ? 'text-green-600' : c.stats.reliabilityIndex > 40 ? 'text-amber-600' : 'text-red-600'}`}>
                          {c.stats.reliabilityIndex}<span className="text-2xl text-muted-foreground">%</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center text-sm">
                        <div className="bg-green-50 p-2 rounded text-green-700 border border-green-200">
                          <div className="font-bold text-lg">{c.stats.completed}</div>
                          <div className="text-[10px] uppercase">Concluídas</div>
                        </div>
                        <div className="bg-amber-50 p-2 rounded text-amber-700 border border-amber-200">
                          <div className="font-bold text-lg">{c.stats.inProgress}</div>
                          <div className="text-[10px] uppercase">Andamento</div>
                        </div>
                        <div className="bg-red-50 p-2 rounded text-red-700 border border-red-200">
                          <div className="font-bold text-lg">{c.stats.noEvidence}</div>
                          <div className="text-[10px] uppercase">Sem Evid.</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Chart */}
              <Card className="bg-card mt-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    Score por Categoria
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis dataKey="category" tick={{ fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))', borderRadius: '8px' }}
                        cursor={{ fill: 'hsl(var(--muted)/0.5)' }}
                      />
                      <Legend wrapperStyle={{ paddingTop: '20px' }} />
                      {comparison.map((c, i) => (
                        <Bar 
                          key={c.politician.id} 
                          dataKey={c.politician.name} 
                          fill={COLORS[i % COLORS.length]} 
                          radius={[4, 4, 0, 0]}
                          maxBarSize={40}
                        />
                      ))}
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
