import { pgTable, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const evidenceTable = pgTable("evidence", {
  id: text("id").primaryKey(),
  promiseId: text("promise_id").notNull(),
  title: text("title").notNull(),
  sourceUrl: text("source_url").notNull(),
  date: text("date").notNull(),
  description: text("description").notNull(),
});

export const insertEvidenceSchema = createInsertSchema(evidenceTable);
export type InsertEvidence = z.infer<typeof insertEvidenceSchema>;
export type Evidence = typeof evidenceTable.$inferSelect;
