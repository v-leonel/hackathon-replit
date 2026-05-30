import { Router, type IRouter } from "express";
import { inArray } from "drizzle-orm";
import { db, politiciansTable, promisesTable } from "@workspace/db";
import { ComparePoliticiansResponse } from "@workspace/api-zod";
import { computeStats } from "../lib/stats";

const router: IRouter = Router();

router.get("/compare", async (req, res): Promise<void> => {
  const raw = typeof req.query.ids === "string" ? req.query.ids : "";
  const ids = raw
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  if (ids.length === 0) {
    res.status(400).json({ message: "Informe ao menos um id de político" });
    return;
  }

  const politicians = await db
    .select()
    .from(politiciansTable)
    .where(inArray(politiciansTable.id, ids));

  const promises = await db
    .select()
    .from(promisesTable)
    .where(inArray(promisesTable.politicianId, ids));

  const result = ids
    .map((id) => politicians.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((politician) => ({
      politician,
      stats: computeStats(
        politician.id,
        promises.filter((pr) => pr.politicianId === politician.id),
      ),
    }));

  res.json(ComparePoliticiansResponse.parse(result));
});

export default router;
