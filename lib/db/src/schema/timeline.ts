import { pgTable, text, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const timelineTable = pgTable("timeline_events", {
  id: text("id").primaryKey(),
  promiseId: text("promise_id").notNull(),
  year: integer("year").notNull(),
  month: integer("month"),
  description: text("description").notNull(),
  eventType: text("event_type").notNull(),
});

export const insertTimelineSchema = createInsertSchema(timelineTable);
export type InsertTimeline = z.infer<typeof insertTimelineSchema>;
export type TimelineEvent = typeof timelineTable.$inferSelect;
