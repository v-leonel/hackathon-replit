import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { BarChart3, Home, GitCompare } from "lucide-react";

export function NavBar() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-background/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-blue-400" />
            </div>
            <span className="font-semibold text-sm tracking-tight text-foreground group-hover:text-blue-400 transition-colors">
              PromessaTracker
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          <Link href="/">
            <button
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                location === "/"
                  ? "bg-white/10 text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              Início
            </button>
          </Link>
          <Link href="/comparar">
            <button
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                location.startsWith("/comparar")
                  ? "bg-white/10 text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              Comparar
            </button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
