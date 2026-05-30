import { Router, type IRouter } from "express";
import { eq, or, ilike } from "drizzle-orm";
import { db, politiciansTable, promisesTable, projectsTable } from "@workspace/db";
import {
  ListPoliticiansResponse,
  GetPoliticianParams,
  GetPoliticianResponse,
  ListPoliticianPromisesParams,
  ListPoliticianPromisesResponse,
  ListPoliticianProjectsParams,
  ListPoliticianProjectsResponse,
  GetPoliticianStatsParams,
  GetPoliticianStatsResponse,
} from "@workspace/api-zod";
import { computeStats } from "../lib/stats";

const router: IRouter = Router();

function one(value: string | string[]): string {
  return Array.isArray(value) ? value[0] : value;
}

router.get("/politicians", async (req, res): Promise<void> => {
  const search =
    typeof req.query.search === "string" ? req.query.search.trim() : "";

  const rows = search
    ? await db
        .select()
        .from(politiciansTable)
        .where(
          or(
            ilike(politiciansTable.name, `%${search}%`),
            ilike(politiciansTable.party, `%${search}%`),
            ilike(politiciansTable.role, `%${search}%`),
            ilike(politiciansTable.state, `%${search}%`),
          ),
        )
        .orderBy(politiciansTable.name)
    : await db.select().from(politiciansTable).orderBy(politiciansTable.name);

  res.json(ListPoliticiansResponse.parse(rows));
});

router.get("/politicians/:id", async (req, res): Promise<void> => {
  const params = GetPoliticianParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ message: params.error.message });
    return;
  }

  const [politician] = await db
    .select()
    .from(politiciansTable)
    .where(eq(politiciansTable.id, params.data.id));

  if (!politician) {
    res.status(404).json({ message: "Político não encontrado" });
    return;
  }

  res.json(GetPoliticianResponse.parse(politician));
});

router.get("/politicians/:id/promises", async (req, res): Promise<void> => {
  const params = ListPoliticianPromisesParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ message: params.error.message });
    return;
  }

  const rows = await db
    .select()
    .from(promisesTable)
    .where(eq(promisesTable.politicianId, params.data.id))
    .orderBy(promisesTable.deadline);

  res.json(ListPoliticianPromisesResponse.parse(rows));
});

router.get("/politicians/:id/projects", async (req, res): Promise<void> => {
  const params = ListPoliticianProjectsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ message: params.error.message });
    return;
  }

  const rows = await db
    .select()
    .from(projectsTable)
    .where(eq(projectsTable.politicianId, params.data.id))
    .orderBy(projectsTable.year);

  res.json(ListPoliticianProjectsResponse.parse(rows));
});

router.get("/politicians/:id/stats", async (req, res): Promise<void> => {
  const params = GetPoliticianStatsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ message: params.error.message });
    return;
  }

  const [politician] = await db
    .select()
    .from(politiciansTable)
    .where(eq(politiciansTable.id, params.data.id));

  if (!politician) {
    res.status(404).json({ message: "Político não encontrado" });
    return;
  }

  const promises = await db
    .select()
    .from(promisesTable)
    .where(eq(promisesTable.politicianId, params.data.id));

  res.json(GetPoliticianStatsResponse.parse(computeStats(params.data.id, promises)));
});

export default router;
export { one };
