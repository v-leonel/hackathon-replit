import { useState, useMemo, useRef, useEffect } from "react";
import { useParams, Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { FollowButton } from "@/components/FollowButton";
import { useGetPolitician, getGetPoliticianQueryKey, useGetPoliticianStats, getGetPoliticianStatsQueryKey, useListPoliticianPromises, getListPoliticianPromisesQueryKey, useListPoliticianProjects, getListPoliticianProjectsQueryKey, useChatWithPolitician, useParsePromise } from "@workspace/api-client-react";
import { ArrowLeft, MessageSquare, Bot, Send, BrainCircuit, Calendar, CheckCircle2, CircleDashed, AlertTriangle, AlertCircle, Building2, FileText, HardHat, Lightbulb, FolderKanban, RefreshCw } from "lucide-react";
import { getAiErrorMessage } from "@/lib/ai-error";
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { ChatMessage, ChatMessageRole, Category, PromiseStatus, ParsedPromise } from "@workspace/api-client-react";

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

const PROJECT_TYPE_MAP: Record<string, { label: string, icon: any }> = {
  lei: { label: "Projeto de Lei", icon: FileText },
  obra: { label: "Obra Pública", icon: HardHat },
  iniciativa: { label: "Iniciativa", icon: Lightbulb },
};

const PROJECT_STATUS_MAP: Record<string, { label: string, color: string, icon: any }> = {
  concluido: { label: "Concluído", color: "bg-green-50 text-green-700 border-green-200", icon: CheckCircle2 },
  em_andamento: { label: "Em andamento", color: "bg-amber-50 text-amber-700 border-amber-200", icon: CircleDashed },
  proposto: { label: "Proposto", color: "bg-blue-50 text-blue-700 border-blue-200", icon: AlertCircle },
};

const CATEGORY_ORDER = ["educacao", "saude", "seguranca", "mobilidade", "habitacao"];

export default function PoliticianProfile() {
  const params = useParams();
  const id = params.id as string;

  const { data: politician, isLoading: loadingPol } = useGetPolitician(id, { query: { enabled: !!id, queryKey: getGetPoliticianQueryKey(id) } });
  const { data: stats, isLoading: loadingStats } = useGetPoliticianStats(id, { query: { enabled: !!id, queryKey: getGetPoliticianStatsQueryKey(id) } });
  const { data: promises, isLoading: loadingPromises } = useListPoliticianPromises(id, { query: { enabled: !!id, queryKey: getListPoliticianPromisesQueryKey(id) } });
  const { data: projects, isLoading: loadingProjects } = useListPoliticianProjects(id, { query: { enabled: !!id, queryKey: getListPoliticianProjectsQueryKey(id) } });

  const projectsByCategory = useMemo(() => {
    const grouped: Record<string, typeof projects> = {};
    (projects ?? []).forEach(p => {
      (grouped[p.category] ??= []).push(p);
    });
    return grouped;
  }, [projects]);

  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredPromises = useMemo(() => {
    if (!promises) return [];
    return promises.filter(p => {
      const matchCat = categoryFilter === "all" || p.category === categoryFilter;
      const matchStatus = statusFilter === "all" || p.status === statusFilter;
      return matchCat && matchStatus;
    });
  }, [promises, categoryFilter, statusFilter]);

  // Chat state
  const [chatMessage, setChatMessage] = useState("");
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [chatError, setChatError] = useState<string | null>(null);
  const lastChatRequest = useRef<{ message: string; history: ChatMessage[] } | null>(null);
  const chatMutation = useChatWithPolitician();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, chatMutation.isPending, chatError]);

  const runChat = (message: string, priorHistory: ChatMessage[]) => {
    setChatError(null);
    lastChatRequest.current = { message, history: priorHistory };
    chatMutation.mutate(
      { data: { politicianId: id, message, history: priorHistory } },
      {
        onSuccess: (res) => {
          setHistory([
            ...priorHistory,
            { role: ChatMessageRole.user, content: message },
            { role: ChatMessageRole.assistant, content: res.reply },
          ]);
        },
        onError: (err) => {
          setChatError(getAiErrorMessage(err));
        },
      }
    );
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim() || chatMutation.isPending) return;

    const text = chatMessage.trim();
    const priorHistory = history;
    setHistory([...priorHistory, { role: ChatMessageRole.user, content: text }]);
    setChatMessage("");
    runChat(text, priorHistory);
  };

  const handleRetryChat = () => {
    if (chatMutation.isPending || !lastChatRequest.current) return;
    runChat(lastChatRequest.current.message, lastChatRequest.current.history);
  };

  // Parse state
  const [newPromiseText, setNewPromiseText] = useState("");
  const [parsedPromise, setParsedPromise] = useState<ParsedPromise | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const parseMutation = useParsePromise();

  const handleParse = () => {
    if (!newPromiseText.trim() || parseMutation.isPending) return;
    setParseError(null);
    parseMutation.mutate(
      { data: { text: newPromiseText } },
      {
        onSuccess: (res) => setParsedPromise(res),
        onError: (err) => setParseError(getAiErrorMessage(err)),
      }
    );
  };

  if (loadingPol || loadingStats || loadingPromises) {
    return (
      <Layout>
        <div className="container max-w-screen-xl mx-auto py-8 px-4 space-y-8 animate-fade-in">
          <Skeleton className="h-64 w-full rounded-xl" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!politician || !stats || !promises) {
    return (
      <Layout>
        <div className="container py-20 text-center">Político não encontrado.</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container max-w-screen-xl mx-auto py-8 px-4 space-y-8 animate-fade-in">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para o início
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-card border border-border/70 p-7 rounded-xl">
          <img 
            src={politician.photoUrl || "/favicon.svg"} 
            alt={politician.name}
            className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-4 border-card shadow-md"
          />
          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{politician.name}</h1>
                <FollowButton politicianId={id} className="self-center md:self-start shrink-0" />
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-2 text-muted-foreground">
                <Badge variant="secondary" className="text-sm font-medium">{politician.role}</Badge>
                <span className="flex items-center gap-1"><Building2 className="w-4 h-4" /> {politician.party} - {politician.state}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {politician.mandateStart} - {politician.mandateEnd}</span>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-3xl">
              {politician.bio}
            </p>
          </div>
          
          <div className="w-full md:w-64 bg-muted/30 rounded-xl p-5 flex flex-col items-center justify-center border border-border/60">
            <span className="text-sm font-medium text-muted-foreground mb-2">Índice de Confiabilidade</span>
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" className="text-muted" />
                <circle 
                  cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" 
                  strokeDasharray={`${2 * Math.PI * 45}`} 
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - stats.reliabilityIndex / 100)}`}
                  className={stats.reliabilityIndex > 70 ? "text-green-600" : stats.reliabilityIndex > 40 ? "text-amber-600" : "text-red-600"}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-3xl font-bold">{stats.reliabilityIndex}%</span>
            </div>
          </div>
        </div>

        {/* Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 stagger-1">
          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardDescription>Total de Promessas</CardDescription>
              <CardTitle className="text-4xl">{stats.total}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-card border-green-200">
            <CardHeader className="pb-2">
              <CardDescription className="text-green-700 font-medium">Concluídas</CardDescription>
              <CardTitle className="text-4xl">{stats.completed}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-card border-amber-200">
            <CardHeader className="pb-2">
              <CardDescription className="text-amber-700 font-medium">Em andamento</CardDescription>
              <CardTitle className="text-4xl">{stats.inProgress}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="bg-card border-red-200">
            <CardHeader className="pb-2">
              <CardDescription className="text-red-700 font-medium">Sem evidências</CardDescription>
              <CardTitle className="text-4xl">{stats.noEvidence}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Tabs defaultValue="promises" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
                <TabsTrigger value="promises" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-6">
                  Promessas Registradas
                </TabsTrigger>
                <TabsTrigger value="projects" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-6">
                  Projetos
                </TabsTrigger>
                <TabsTrigger value="analytics" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-6">
                  Desempenho por Área
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="promises" className="space-y-6 pt-6">
                <div className="flex flex-col sm:flex-row gap-4 bg-muted/25 border border-border/60 p-4 rounded-xl">
                  <select 
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={categoryFilter}
                    onChange={e => setCategoryFilter(e.target.value)}
                  >
                    <option value="all">Todas as Áreas</option>
                    {Object.entries(CATEGORY_MAP).map(([k, v]) => (
                      <option key={k} value={k}>{v}</option>
                    ))}
                  </select>
                  
                  <select 
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                  >
                    <option value="all">Todos os Status</option>
                    {Object.entries(STATUS_MAP).map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-4">
                  {filteredPromises.length === 0 ? (
                    <div className="text-center py-12 border rounded-xl bg-card border-dashed">
                      <p className="text-muted-foreground">Nenhuma promessa encontrada com os filtros atuais.</p>
                    </div>
                  ) : (
                    filteredPromises.map(promise => {
                      const status = STATUS_MAP[promise.status];
                      const StatusIcon = status.icon;
                      
                      return (
                        <Link key={promise.id} href={`/politicos/${id}/promessas/${promise.id}`}>
                          <Card className="hover:border-primary/50 transition-colors cursor-pointer group bg-card">
                            <CardContent className="p-6">
                              <div className="flex flex-col md:flex-row md:items-start gap-4 justify-between">
                                <div className="space-y-3 flex-1">
                                  <div className="flex flex-wrap gap-2">
                                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                                      {CATEGORY_MAP[promise.category]}
                                    </Badge>
                                    <Badge variant="outline" className={status.color}>
                                      <StatusIcon className="w-3 h-3 mr-1" />
                                      {status.label}
                                    </Badge>
                                  </div>
                                  <h3 className="text-lg font-medium leading-tight group-hover:text-primary transition-colors">
                                    {promise.text}
                                  </h3>
                                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                    {promise.deadline && (
                                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4"/> Prazo: {promise.deadline}</span>
                                    )}
                                    <span className="flex items-center gap-1">
                                      <BrainCircuit className="w-4 h-4"/> Confiança IA: {promise.confidence}%
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      );
                    })
                  )}
                </div>
              </TabsContent>

              <TabsContent value="projects" className="space-y-8 pt-6">
                {loadingProjects ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Skeleton className="h-40 rounded-lg" />
                    <Skeleton className="h-40 rounded-lg" />
                    <Skeleton className="h-40 rounded-lg" />
                    <Skeleton className="h-40 rounded-lg" />
                  </div>
                ) : !projects || projects.length === 0 ? (
                  <div className="text-center py-12 border rounded-lg bg-card border-dashed">
                    <FolderKanban className="w-10 h-10 mx-auto mb-3 text-muted-foreground/50" />
                    <p className="text-muted-foreground">Nenhum projeto cadastrado para este político.</p>
                  </div>
                ) : (
                  CATEGORY_ORDER.filter(cat => projectsByCategory[cat]?.length).map(cat => (
                    <div key={cat} className="space-y-4">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold tracking-tight">{CATEGORY_MAP[cat]}</h3>
                        <Badge variant="secondary" className="rounded-full">{projectsByCategory[cat]!.length}</Badge>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {projectsByCategory[cat]!.map(project => {
                          const type = PROJECT_TYPE_MAP[project.type];
                          const status = PROJECT_STATUS_MAP[project.status];
                          const TypeIcon = type?.icon ?? FolderKanban;
                          const StatusIcon = status?.icon ?? CircleDashed;
                          return (
                            <Card key={project.id} className="bg-card flex flex-col">
                              <CardContent className="p-5 space-y-3 flex flex-col flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                                    <TypeIcon className="w-3 h-3 mr-1" />
                                    {type?.label ?? project.type}
                                  </Badge>
                                  {status && (
                                    <Badge variant="outline" className={status.color}>
                                      <StatusIcon className="w-3 h-3 mr-1" />
                                      {status.label}
                                    </Badge>
                                  )}
                                </div>
                                <h4 className="text-base font-medium leading-tight">{project.title}</h4>
                                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{project.description}</p>
                                <div className="flex items-center gap-1 text-sm text-muted-foreground pt-1 border-t">
                                  <Calendar className="w-4 h-4" /> {project.year}
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </TabsContent>
              
              <TabsContent value="analytics" className="pt-6">
                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle>Score por Área</CardTitle>
                  </CardHeader>
                  <CardContent className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={stats.byCategory.map(c => ({...c, name: CATEGORY_MAP[c.category]}))}>
                        <PolarGrid stroke="hsl(var(--border))" />
                        <PolarAngleAxis dataKey="name" tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))" }} />
                        <Radar name="Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.4} />
                        <RechartsTooltip 
                          contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }}
                          itemStyle={{ color: "hsl(var(--primary))" }}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <Card className="bg-card border-border/70 flex flex-col h-[500px]">
              <CardHeader className="border-b border-border/60 pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Bot className="w-5 h-5 text-primary" />
                  Fale com a IA
                </CardTitle>
                <CardDescription>Faça perguntas sobre {politician.name}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col" ref={scrollRef}>
                {history.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground space-y-4 opacity-50">
                    <MessageSquare className="w-12 h-12 mb-2" />
                    <p className="text-sm">Exemplos:</p>
                    <div className="flex flex-col gap-2 w-full max-w-[200px]">
                      <Button variant="outline" size="sm" onClick={() => setChatMessage("Como está a saúde?")}>Como está a saúde?</Button>
                      <Button variant="outline" size="sm" onClick={() => setChatMessage("Principais obras?")}>Principais obras?</Button>
                    </div>
                  </div>
                ) : (
                  history.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] rounded-2xl px-4 py-2 ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-sm' : 'bg-muted rounded-tl-sm'}`}>
                        <p className="text-sm leading-relaxed">{msg.content}</p>
                      </div>
                    </div>
                  ))
                )}
                {chatMutation.isPending && (
                  <div className="flex justify-start">
                    <div className="bg-muted max-w-[85%] rounded-2xl px-4 py-3 rounded-tl-sm flex gap-1 items-center">
                      <span className="w-2 h-2 rounded-full bg-foreground/30 animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-foreground/30 animate-bounce" style={{animationDelay: '150ms'}} />
                      <span className="w-2 h-2 rounded-full bg-foreground/30 animate-bounce" style={{animationDelay: '300ms'}} />
                    </div>
                  </div>
                )}
                {chatError && !chatMutation.isPending && (
                  <div className="flex justify-start">
                    <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-destructive/10 border border-destructive/30 px-4 py-3 space-y-2">
                      <div className="flex items-start gap-2 text-sm text-destructive">
                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                        <p className="leading-relaxed">{chatError}</p>
                      </div>
                      <Button variant="outline" size="sm" onClick={handleRetryChat} className="h-8 gap-1.5">
                        <RefreshCw className="w-3.5 h-3.5" />
                        Tentar novamente
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
              <div className="p-4 border-t border-border/60">
                <form onSubmit={handleSendChat} className="flex gap-2">
                  <Input 
                    placeholder="Digite sua pergunta..." 
                    value={chatMessage} 
                    onChange={e => setChatMessage(e.target.value)}
                    disabled={chatMutation.isPending}
                    className="flex-1 bg-background"
                  />
                  <Button type="submit" size="icon" disabled={!chatMessage.trim() || chatMutation.isPending}>
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </Card>

            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BrainCircuit className="w-5 h-5 text-primary" />
                  Cadastrar Promessa
                </CardTitle>
                <CardDescription>Extraia dados de texto livre com IA.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea 
                  placeholder="Cole o texto da promessa ou discurso aqui..." 
                  className="min-h-[100px] resize-none"
                  value={newPromiseText}
                  onChange={e => setNewPromiseText(e.target.value)}
                />
                <Button className="w-full" onClick={handleParse} disabled={parseMutation.isPending || !newPromiseText.trim()}>
                  {parseMutation.isPending ? "Analisando..." : "Analisar com IA"}
                </Button>

                {parseError && !parseMutation.isPending && (
                  <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 space-y-3 animate-fade-in">
                    <div className="flex items-start gap-2 text-sm text-destructive">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <p className="leading-relaxed">{parseError}</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleParse} className="w-full gap-1.5">
                      <RefreshCw className="w-3.5 h-3.5" />
                      Tentar novamente
                    </Button>
                  </div>
                )}

                {parsedPromise && (
                  <div className="p-4 bg-muted/30 rounded-xl space-y-3 mt-4 border border-border animate-fade-in">
                    <div className="flex justify-between items-start">
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                        {CATEGORY_MAP[parsedPromise.category] || parsedPromise.category}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold">Ação Extraída:</p>
                      <p className="text-sm text-muted-foreground">{parsedPromise.action}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm pt-2 border-t">
                      {parsedPromise.deadline && <div><span className="font-semibold">Prazo:</span> {parsedPromise.deadline}</div>}
                      {parsedPromise.quantity && <div><span className="font-semibold">Meta:</span> {parsedPromise.quantity} {parsedPromise.unit}</div>}
                    </div>
                    <Button variant="outline" className="w-full mt-2" size="sm" onClick={() => {setParsedPromise(null); setNewPromiseText("");}}>
                      Concluir Demo
                    </Button>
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
