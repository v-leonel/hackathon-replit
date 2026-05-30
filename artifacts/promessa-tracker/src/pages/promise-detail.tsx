import { useParams, Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetPromise, getGetPromiseQueryKey, useEvaluatePromise } from "@workspace/api-client-react";
import { ArrowLeft, BrainCircuit, ExternalLink, Calendar, CheckCircle2, CircleDashed, AlertTriangle, Scale, Clock, AlertCircle, RefreshCw } from "lucide-react";
import { useState } from "react";
import { EvaluateResponse } from "@workspace/api-client-react";
import { getAiErrorMessage } from "@/lib/ai-error";

const STATUS_MAP: Record<string, { label: string, color: string, icon: any }> = {
  concluida: { label: "Concluída", color: "bg-green-50 text-green-700 border-green-200", icon: CheckCircle2 },
  em_andamento: { label: "Em andamento", color: "bg-amber-50 text-amber-700 border-amber-200", icon: CircleDashed },
  sem_evidencias: { label: "Sem evidências", color: "bg-red-50 text-red-700 border-red-200", icon: AlertTriangle },
};

const CATEGORY_MAP: Record<string, string> = {
  educacao: "Educação",
  saude: "Saúde",
  seguranca: "Segurança",
  mobilidade: "Mobilidade",
  habitacao: "Habitação",
};

export default function PromiseDetail() {
  const params = useParams();
  const politicianId = params.id as string;
  const promiseId = params.promiseId as string;

  const { data: promise, isLoading } = useGetPromise(promiseId, { query: { enabled: !!promiseId, queryKey: getGetPromiseQueryKey(promiseId) } });
  
  const evalMutation = useEvaluatePromise();
  const [evalResult, setEvalResult] = useState<EvaluateResponse | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);

  const handleEvaluate = () => {
    if (!promise || evalMutation.isPending) return;
    setEvalError(null);
    evalMutation.mutate(
      { 
        data: { 
          promiseText: promise.text, 
          evidence: promise.evidence.map(e => ({ title: e.title, description: e.description })) 
        } 
      },
      {
        onSuccess: (res) => setEvalResult(res),
        onError: (err) => setEvalError(getAiErrorMessage(err)),
      }
    );
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container max-w-screen-xl mx-auto py-8 px-4 space-y-8 animate-fade-in">
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </Layout>
    );
  }

  if (!promise) {
    return (
      <Layout>
        <div className="container py-20 text-center">Promessa não encontrada.</div>
      </Layout>
    );
  }

  const currentStatus = STATUS_MAP[promise.status];
  const StatusIcon = currentStatus.icon;

  return (
    <Layout>
      <div className="container max-w-screen-xl mx-auto py-8 px-4 space-y-8 animate-fade-in">
        <Link href={`/politicos/${politicianId}`} className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para {promise.politicianName}
        </Link>

        {/* Hero Section */}
        <div className="bg-card border border-border/70 p-8 rounded-xl">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-sm px-3 py-1">
                {CATEGORY_MAP[promise.category]}
              </Badge>
              <Badge variant="outline" className={`${currentStatus.color} text-sm px-3 py-1`}>
                <StatusIcon className="w-4 h-4 mr-2" />
                {currentStatus.label}
              </Badge>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight max-w-4xl">
              {promise.text}
            </h1>
            
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground pt-4 border-t border-border/50">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Prazo: <strong className="text-foreground">{promise.deadline || "Não definido"}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4" />
                <span>Meta: <strong className="text-foreground">{promise.quantity ? `${promise.quantity} ${promise.unit}` : "N/A"}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-primary" />
                <span>Confiança IA: <strong className="text-foreground">{promise.confidence}%</strong></span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <BrainCircuit className="w-6 h-6 text-primary" />
                Justificativa da IA
              </h2>
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <p className="leading-relaxed">{promise.justification}</p>
                </CardContent>
              </Card>
              <div className="flex justify-end pt-2">
                <Button variant="outline" onClick={handleEvaluate} disabled={evalMutation.isPending}>
                  {evalMutation.isPending ? "Analisando..." : "Reavaliar com IA"}
                </Button>
              </div>

              {evalError && !evalMutation.isPending && (
                <Card className="bg-destructive/10 border-destructive/30 mt-4 animate-slide-up">
                  <CardContent className="p-6 space-y-3">
                    <div className="flex items-start gap-2 text-destructive">
                      <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                      <p className="text-sm leading-relaxed">{evalError}</p>
                    </div>
                    <div className="flex justify-end">
                      <Button variant="outline" size="sm" onClick={handleEvaluate} className="gap-1.5">
                        <RefreshCw className="w-3.5 h-3.5" />
                        Tentar novamente
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {evalResult && (
                <Card className="bg-card border-primary mt-4 animate-slide-up">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-primary font-semibold">
                      <CheckCircle2 className="w-5 h-5" /> Nova Avaliação Concluída
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className={STATUS_MAP[evalResult.status].color}>
                        {STATUS_MAP[evalResult.status].label}
                      </Badge>
                      <Badge variant="secondary">Confiança: {evalResult.confidence}%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg border">
                      {evalResult.justification}
                    </p>
                  </CardContent>
                </Card>
              )}
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">Evidências</h2>
              {promise.evidence.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground border border-dashed rounded-xl bg-card">
                  Nenhuma evidência registrada ainda.
                </div>
              ) : (
                <div className="space-y-4">
                  {promise.evidence.map(ev => (
                    <Card key={ev.id} className="bg-card hover:bg-muted/20 transition-colors">
                      <CardContent className="p-5 space-y-3">
                        <div className="flex justify-between items-start gap-4">
                          <h3 className="font-semibold text-lg line-clamp-2">{ev.title}</h3>
                          <a href={ev.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 flex-shrink-0">
                            <ExternalLink className="w-5 h-5" />
                          </a>
                        </div>
                        <p className="text-sm text-muted-foreground">{ev.description}</p>
                        <div className="text-xs text-muted-foreground font-mono bg-background inline-block px-2 py-1 rounded">
                          {ev.date}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </section>
          </div>

          <div className="space-y-6">
            <Card className="bg-card sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Linha do Tempo
                </CardTitle>
              </CardHeader>
              <CardContent>
                {promise.timeline.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">Sem eventos registrados.</p>
                ) : (
                  <div className="relative border-l-2 border-muted ml-3 space-y-8 py-2">
                    {promise.timeline.map((event, i) => (
                      <div key={event.id} className={`relative pl-6 animate-slide-up stagger-${(i%5)+1}`}>
                        <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                        <div className="mb-1 text-sm font-semibold text-primary">
                          {event.month ? `${event.month}/${event.year}` : event.year}
                        </div>
                        <div className="bg-muted/30 p-3 rounded-lg border text-sm space-y-1">
                          <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{event.eventType}</span>
                          <p className="text-foreground">{event.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
