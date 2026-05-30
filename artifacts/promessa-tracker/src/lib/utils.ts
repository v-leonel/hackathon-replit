import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const categoryLabels: Record<string, string> = {
  educacao: "Educação",
  saude: "Saúde",
  seguranca: "Segurança",
  mobilidade: "Mobilidade",
  habitacao: "Habitação",
};

export const statusLabels: Record<string, string> = {
  concluida: "Concluída",
  em_andamento: "Em Andamento",
  sem_evidencias: "Sem Evidências",
};

export const statusColors: Record<string, string> = {
  concluida: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  em_andamento: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  sem_evidencias: "text-slate-400 bg-slate-400/10 border-slate-400/30",
};

export const statusDotColors: Record<string, string> = {
  concluida: "bg-emerald-400",
  em_andamento: "bg-amber-400",
  sem_evidencias: "bg-slate-400",
};

export const categoryBadgeColors: Record<string, string> = {
  educacao: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  saude: "text-green-400 bg-green-400/10 border-green-400/30",
  seguranca: "text-red-400 bg-red-400/10 border-red-400/30",
  mobilidade: "text-orange-400 bg-orange-400/10 border-orange-400/30",
  habitacao: "text-purple-400 bg-purple-400/10 border-purple-400/30",
};

export const categoryChartColors: Record<string, string> = {
  educacao: "#60a5fa",
  saude: "#4ade80",
  seguranca: "#f87171",
  mobilidade: "#fb923c",
  habitacao: "#c084fc",
};

export function getReliabilityColor(score: number): string {
  if (score >= 75) return "text-emerald-400";
  if (score >= 50) return "text-amber-400";
  if (score >= 25) return "text-orange-400";
  return "text-red-400";
}

export function getReliabilityRingColor(score: number): string {
  if (score >= 75) return "stroke-emerald-400";
  if (score >= 50) return "stroke-amber-400";
  if (score >= 25) return "stroke-orange-400";
  return "stroke-red-400";
}
