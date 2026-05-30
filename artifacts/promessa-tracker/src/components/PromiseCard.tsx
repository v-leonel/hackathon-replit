import { Link } from "wouter";
import { motion } from "framer-motion";
import { ElectoralPromise } from "@workspace/api-client-react";
import { categoryLabels, categoryBadgeColors, statusColors, statusLabels, statusDotColors, cn } from "@/lib/utils";
import { CalendarDays, TrendingUp } from "lucide-react";

interface Props {
  promise: ElectoralPromise;
  politicianId: string;
  index?: number;
}

export function PromiseCard({ promise, politicianId, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link href={`/politicos/${politicianId}/promessas/${promise.id}`}>
        <div className="group relative bg-card border border-card-border rounded-xl p-5 hover:border-white/20 transition-all duration-200 cursor-pointer hover:bg-card/80">
          <div className="flex items-start justify-between gap-3 mb-3">
            <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full border", categoryBadgeColors[promise.category])}>
              {categoryLabels[promise.category]}
            </span>
            <span className={cn("flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full border", statusColors[promise.status])}>
              <span className={cn("w-1.5 h-1.5 rounded-full", statusDotColors[promise.status])} />
              {statusLabels[promise.status]}
            </span>
          </div>

          <p className="text-sm text-foreground/90 leading-relaxed line-clamp-2 mb-4 group-hover:text-foreground transition-colors">
            {promise.text}
          </p>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5" />
              Prazo {promise.deadline}
            </span>
            <span className="flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="text-foreground/70 font-medium">{promise.confidence}%</span> confiança
            </span>
          </div>

          {/* Progress bar for confidence */}
          <div className="mt-3 h-1 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-700"
              style={{ width: `${promise.confidence}%` }}
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
