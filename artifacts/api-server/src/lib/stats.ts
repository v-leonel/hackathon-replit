import type { PromiseRow } from "@workspace/db";

const CATEGORIES = [
  "educacao",
  "saude",
  "seguranca",
  "mobilidade",
  "habitacao",
] as const;

function scoreFor(completed: number, inProgress: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed * 100 + inProgress * 50) / total);
}

export function computeStats(politicianId: string, promises: PromiseRow[]) {
  const total = promises.length;
  const completed = promises.filter((p) => p.status === "concluida").length;
  const inProgress = promises.filter((p) => p.status === "em_andamento").length;
  const noEvidence = promises.filter((p) => p.status === "sem_evidencias").length;

  const byCategory = CATEGORIES.map((category) => {
    const inCat = promises.filter((p) => p.category === category);
    const cTotal = inCat.length;
    const cCompleted = inCat.filter((p) => p.status === "concluida").length;
    const cInProgress = inCat.filter((p) => p.status === "em_andamento").length;
    const cNoEvidence = inCat.filter((p) => p.status === "sem_evidencias").length;
    return {
      category,
      total: cTotal,
      completed: cCompleted,
      inProgress: cInProgress,
      noEvidence: cNoEvidence,
      score: scoreFor(cCompleted, cInProgress, cTotal),
    };
  }).filter((c) => c.total > 0);

  return {
    politicianId,
    total,
    completed,
    inProgress,
    noEvidence,
    reliabilityIndex: scoreFor(completed, inProgress, total),
    byCategory,
  };
}
