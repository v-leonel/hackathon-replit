import { motion } from "framer-motion";
import { CheckCircle2, Clock, AlertCircle, Shield } from "lucide-react";
import { PoliticianStats } from "@workspace/api-client-react";
import { ReliabilityGauge } from "./ReliabilityGauge";

interface Props {
  stats: PoliticianStats;
}

export function StatsCards({ stats }: Props) {
  const cards = [
    {
      label: "Concluídas",
      value: stats.completed,
      total: stats.total,
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20",
    },
    {
      label: "Em Andamento",
      value: stats.inProgress,
      total: stats.total,
      icon: Clock,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20",
    },
    {
      label: "Sem Evidências",
      value: stats.noEvidence,
      total: stats.total,
      icon: AlertCircle,
      color: "text-slate-400",
      bg: "bg-slate-400/10",
      border: "border-slate-400/20",
    },
    {
      label: "Total",
      value: stats.total,
      total: stats.total,
      icon: Shield,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.3 }}
          className={`bg-card border rounded-xl p-4 ${card.border}`}
        >
          <div className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center mb-3`}>
            <card.icon className={`w-4 h-4 ${card.color}`} />
          </div>
          <div className={`text-2xl font-bold tabular-nums ${card.color}`}>{card.value}</div>
          <div className="text-xs text-muted-foreground mt-0.5">{card.label}</div>
          <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${card.bg.replace("/10", "/60")}`}
              style={{ width: `${(card.value / card.total) * 100}%` }}
            />
          </div>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32, duration: 0.3 }}
        className="bg-card border border-blue-500/20 rounded-xl p-4 flex flex-col items-center justify-center"
      >
        <ReliabilityGauge score={stats.reliabilityIndex} size={100} />
        <div className="text-xs text-muted-foreground mt-1 text-center">Confiabilidade</div>
      </motion.div>
    </div>
  );
}
