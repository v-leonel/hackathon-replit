import { Router, type IRouter } from "express";
import { eq, asc } from "drizzle-orm";
import {
  db,
  promisesTable,
  politiciansTable,
  evidenceTable,
  timelineTable,
} from "@workspace/db";
import { GetPromiseParams, GetPromiseResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/promises/:id", async (req, res): Promise<void> => {
  const params = GetPromiseParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ message: params.error.message });
    return;
  }

  const [promise] = await db
    .select()
    .from(promisesTable)
    .where(eq(promisesTable.id, params.data.id));

  if (!promise) {
    res.status(404).json({ message: "Promessa não encontrada" });
    return;
  }

  const [politician] = await db
    .select()
    .from(politiciansTable)
    .where(eq(politiciansTable.id, promise.politicianId));

  const evidence = await db
    .select()
    .from(evidenceTable)
    .where(eq(evidenceTable.promiseId, promise.id))
    .orderBy(asc(evidenceTable.date));

  const timeline = await db
    .select()
    .from(timelineTable)
    .where(eq(timelineTable.promiseId, promise.id))
    .orderBy(asc(timelineTable.year));

  res.json(
    GetPromiseResponse.parse({
      ...promise,
      politicianName: politician?.name ?? "Desconhecido",
      evidence,
      timeline,
    }),
  );
});

export default router;
