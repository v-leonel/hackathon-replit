import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Building2, ArrowRight } from "lucide-react";
import { FollowButton } from "@/components/FollowButton";
import type { Politician } from "@workspace/api-client-react";

interface PoliticianCardProps {
  politician: Politician;
}

export function PoliticianCard({ politician }: PoliticianCardProps) {
  return (
    <div className="flex flex-col rounded-xl border border-border/70 bg-card p-6 transition-colors hover:border-primary/40">
      <div className="flex items-start gap-4">
        <img
          src={politician.photoUrl || "/favicon.svg"}
          alt={politician.name}
          className="h-16 w-16 rounded-full border border-border object-cover"
        />
        <div className="min-w-0 flex-1">
          <Link
            href={`/politicos/${politician.id}`}
            className="font-semibold tracking-tight text-foreground hover:text-primary transition-colors line-clamp-1"
          >
            {politician.name}
          </Link>
          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <Badge variant="secondary" className="font-medium">{politician.role}</Badge>
            <span className="flex items-center gap-1">
              <Building2 className="h-3 w-3" /> {politician.party} - {politician.state}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-4 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {politician.bio}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <Link
          href={`/politicos/${politician.id}`}
          className="inline-flex items-center text-sm font-medium text-primary hover:underline"
        >
          Ver perfil
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
        <FollowButton politicianId={politician.id} size="sm" />
      </div>
    </div>
  );
}
