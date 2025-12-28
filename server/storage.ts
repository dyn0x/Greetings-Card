import { type Card, type InsertCard, cards } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  createCard(card: InsertCard): Promise<Card>;
  getCard(id: string): Promise<Card | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createCard(insertCard: InsertCard): Promise<Card> {
    const [card] = await db.insert(cards).values(insertCard).returning();
    return card;
  }

  async getCard(id: string): Promise<Card | undefined> {
    const [card] = await db.select().from(cards).where(eq(cards.id, id));
    return card;
  }
}

export const storage = new DatabaseStorage();
