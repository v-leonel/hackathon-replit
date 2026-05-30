/**
 * Domain labels and status/category colors mirrored from the web artifact's
 * src/lib/utils.ts so both products speak the same visual language.
 */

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

export const projectTypeLabels: Record<string, string> = {
  lei: "Lei",
  obra: "Obra",
  iniciativa: "Iniciativa",
};

export const projectStatusLabels: Record<string, string> = {
  proposto: "Proposto",
  em_andamento: "Em Andamento",
  concluido: "Concluído",
};

type Tone = { text: string; bg: string; border: string };

export const statusColors: Record<string, Tone & { dot: string }> = {
  concluida: {
    text: "#34d399",
    bg: "rgba(52,211,153,0.10)",
    border: "rgba(52,211,153,0.30)",
    dot: "#34d399",
  },
  em_andamento: {
    text: "#fbbf24",
    bg: "rgba(251,191,36,0.10)",
    border: "rgba(251,191,36,0.30)",
    dot: "#fbbf24",
  },
  sem_evidencias: {
    text: "#94a3b8",
    bg: "rgba(148,163,184,0.10)",
    border: "rgba(148,163,184,0.30)",
    dot: "#94a3b8",
  },
};

export const projectStatusColors: Record<string, Tone & { dot: string }> = {
  concluido: statusColors.concluida,
  em_andamento: statusColors.em_andamento,
  proposto: {
    text: "#60a5fa",
    bg: "rgba(96,165,250,0.10)",
    border: "rgba(96,165,250,0.30)",
    dot: "#60a5fa",
  },
};

export const categoryColors: Record<string, Tone> = {
  educacao: {
    text: "#60a5fa",
    bg: "rgba(96,165,250,0.10)",
    border: "rgba(96,165,250,0.30)",
  },
  saude: {
    text: "#4ade80",
    bg: "rgba(74,222,128,0.10)",
    border: "rgba(74,222,128,0.30)",
  },
  seguranca: {
    text: "#f87171",
    bg: "rgba(248,113,113,0.10)",
    border: "rgba(248,113,113,0.30)",
  },
  mobilidade: {
    text: "#fb923c",
    bg: "rgba(251,146,60,0.10)",
    border: "rgba(251,146,60,0.30)",
  },
  habitacao: {
    text: "#c084fc",
    bg: "rgba(192,132,252,0.10)",
    border: "rgba(192,132,252,0.30)",
  },
};

export const categoryChartColors: Record<string, string> = {
  educacao: "#60a5fa",
  saude: "#4ade80",
  seguranca: "#f87171",
  mobilidade: "#fb923c",
  habitacao: "#c084fc",
};

export function reliabilityColor(score: number): string {
  if (score >= 75) return "#34d399";
  if (score >= 50) return "#fbbf24";
  if (score >= 25) return "#fb923c";
  return "#f87171";
}
