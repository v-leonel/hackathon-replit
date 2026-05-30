import { pgTable, text, integer, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const aiJustificationsTable = pgTable("ai_justifications", {
  id: serial("id").primaryKey(),
  promiseId: integer("promise_id").notNull(),
  justification: text("justification").notNull(),
  generatedAt: timestamp("generated_at").defaultNow().notNull(),
});

export const insertAiJustificationSchema = createInsertSchema(aiJustificationsTable).omit({ id: true });
export type InsertAiJustification = z.infer<typeof insertAiJustificationSchema>;
export type AiJustification = typeof aiJustificationsTable.$inferSelect;
