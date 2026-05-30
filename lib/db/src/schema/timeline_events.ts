import { pgTable, text, integer, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const timelineEventsTable = pgTable("timeline_events", {
  id: serial("id").primaryKey(),
  promiseId: integer("promise_id").notNull(),
  year: integer("year").notNull(),
  month: integer("month"),
  description: text("description").notNull(),
  eventType: text("event_type").notNull(),
});

export const insertTimelineEventSchema = createInsertSchema(timelineEventsTable).omit({ id: true });
export type InsertTimelineEvent = z.infer<typeof insertTimelineEventSchema>;
export type TimelineEvent = typeof timelineEventsTable.$inferSelect;
