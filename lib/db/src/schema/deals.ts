import { pgTable, serial, text, numeric, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const dealsTable = pgTable("deals", {
  id: serial("id").primaryKey(),
  accountName: text("account_name").notNull(),
  stage: text("stage").notNull(),
  dealValue: numeric("deal_value", { precision: 12, scale: 2 }).notNull(),
  daysInStage: integer("days_in_stage").notNull().default(0),
  healthScore: integer("health_score").notNull().default(50),
  lastActivity: timestamp("last_activity").notNull().defaultNow(),
  aiFlag: text("ai_flag").notNull().default("Watch"),
  owner: text("owner").notNull(),
  closeDate: timestamp("close_date").notNull(),
  aiSummary: text("ai_summary").notNull().default(""),
  recommendedNextAction: text("recommended_next_action").notNull().default(""),
});

export const insertDealSchema = createInsertSchema(dealsTable).omit({ id: true });
export type InsertDeal = z.infer<typeof insertDealSchema>;
export type Deal = typeof dealsTable.$inferSelect;

export const activitiesTable = pgTable("deal_activities", {
  id: serial("id").primaryKey(),
  dealId: integer("deal_id").notNull().references(() => dealsTable.id),
  type: text("type").notNull(),
  date: timestamp("date").notNull(),
  description: text("description").notNull(),
});

export const insertActivitySchema = createInsertSchema(activitiesTable).omit({ id: true });
export type InsertActivity = z.infer<typeof insertActivitySchema>;
export type Activity = typeof activitiesTable.$inferSelect;
