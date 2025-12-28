import { pgTable, text, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const cards = pgTable("cards", {
  id: uuid("id").defaultRandom().primaryKey(),
  recipientName: text("recipient_name").notNull(),
  senderName: text("sender_name").notNull(),
  message: text("message").notNull(),
  theme: text("theme").default("festive").notNull(), // festive, fireworks, cozy
});

export const insertCardSchema = createInsertSchema(cards).pick({
  recipientName: true,
  senderName: true,
  message: true,
  theme: true,
});

export type Card = typeof cards.$inferSelect;
export type InsertCard = z.infer<typeof insertCardSchema>;
