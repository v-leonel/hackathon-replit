import { pgTable, text, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const promisesTable = pgTable("promises", {
  id: text("id").primaryKey(),
  politicianId: text("politician_id").notNull(),
  text: text("text").notNull(),
  action: text("action").notNull(),
  category: text("category").notNull(),
  status: text("status").notNull(),
  deadline: integer("deadline").notNull(),
  confidence: integer("confidence").notNull(),
  quantity: integer("quantity"),
  unit: text("unit"),
  justification: text("justification").notNull().default(""),
});

export const insertPromiseSchema = createInsertSchema(promisesTable);
export type InsertPromise = z.infer<typeof insertPromiseSchema>;
export type PromiseRow = typeof promisesTable.$inferSelect;
