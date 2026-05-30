import { FC, ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Activity, LayoutDashboard, GitCompare, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: ReactNode;
}

export const Layout: FC<LayoutProps> = ({ children }) => {
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-noise bg-background dark">
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-8 mx-auto">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <Activity className="h-6 w-6 text-primary" />
              <span className="font-bold tracking-tight text-lg hidden sm:inline-block">
                PromessaTracker
              </span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link 
                href="/" 
                className={`transition-colors hover:text-foreground/80 ${location === "/" ? "text-foreground" : "text-foreground/60"}`}
              >
                Início
              </Link>
              <Link 
                href="/comparar" 
                className={`transition-colors hover:text-foreground/80 ${location.startsWith("/comparar") ? "text-foreground" : "text-foreground/60"}`}
              >
                Comparar Políticos
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Pesquisar..."
                className="h-9 w-64 rounded-md border border-input bg-muted/50 pl-9 pr-4 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
            
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="border-t border-border/40 py-6 md:py-0">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 md:h-16 px-4 md:px-8 mx-auto text-sm text-muted-foreground">
          <p>
            A democracia não termina na urna. <span className="font-semibold text-foreground">PromessaTracker</span>
          </p>
          <p>
            Hackathon Demo &copy; {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};
