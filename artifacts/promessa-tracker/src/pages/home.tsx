import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Scale, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      <div className="flex-1 flex flex-col items-center justify-center py-20 px-4">
        <div className="max-w-4xl text-center space-y-8 animate-slide-up">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <ShieldCheck className="mr-2 h-4 w-4" />
            Transparência Cidadã
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight">
            A democracia não termina <br className="hidden md:block"/>
            <span className="civic-gradient">na urna.</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Monitore e cobre as promessas de campanha dos seus representantes. 
            Dados reais, evidências concretas e análise impulsionada por inteligência artificial para uma política mais transparente.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8 rounded-full">
              Ver Promessas
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-12 px-8 rounded-full border-border bg-background/50 hover:bg-muted" asChild>
              <Link href="/comparar">Comparar Políticos</Link>
            </Button>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mt-32 px-4">
          <div className="flex flex-col items-center text-center space-y-3 animate-slide-up stagger-1">
            <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold">Índice de Confiabilidade</h3>
            <p className="text-sm text-muted-foreground">
              Métrica calculada com base no histórico de cumprimento de promessas de cada político.
            </p>
          </div>
          <div className="flex flex-col items-center text-center space-y-3 animate-slide-up stagger-2">
            <div className="h-12 w-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-500">
              <Scale className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold">Comparação Direta</h3>
            <p className="text-sm text-muted-foreground">
              Compare diferentes candidatos lado a lado e veja quem realmente entrega o que promete.
            </p>
          </div>
          <div className="flex flex-col items-center text-center space-y-3 animate-slide-up stagger-3">
            <div className="h-12 w-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-500">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold">Análise por IA</h3>
            <p className="text-sm text-muted-foreground">
              Nossa inteligência artificial analisa textos de promessas e busca evidências automaticamente.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
