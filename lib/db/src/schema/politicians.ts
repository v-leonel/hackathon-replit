import { pgTable, text, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const politiciansTable = pgTable("politicians", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  party: text("party").notNull(),
  state: text("state").notNull(),
  mandateStart: integer("mandate_start").notNull(),
  mandateEnd: integer("mandate_end").notNull(),
  photoUrl: text("photo_url").notNull(),
  bio: text("bio").notNull(),
});

export const insertPoliticianSchema = createInsertSchema(politiciansTable);
export type InsertPolitician = z.infer<typeof insertPoliticianSchema>;
export type Politician = typeof politiciansTable.$inferSelect;
