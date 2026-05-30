import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Compass, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <div className="container max-w-screen-md mx-auto flex flex-1 flex-col items-center justify-center text-center py-28 px-4 animate-fade-in">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-muted/40 text-muted-foreground">
          <Compass className="h-8 w-8" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Erro 404</p>
        <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Página não encontrada
        </h1>
        <p className="mt-4 max-w-md text-muted-foreground leading-relaxed">
          A página que você procura não existe ou foi movida. Que tal voltar ao início e continuar acompanhando seus representantes?
        </p>
        <Button asChild size="lg" className="mt-8 h-12 px-8 text-base">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para o início
          </Link>
        </Button>
      </div>
    </Layout>
  );
}
