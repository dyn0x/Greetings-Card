import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { cards } from "@shared/schema";
import { sql } from "drizzle-orm";

import healthRouter from './routes/health';

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed database
  const [countResult] = await db.select({ count: sql<number>`count(*)` }).from(cards);
  if (Number(countResult.count) === 0) {
    await storage.createCard({
      recipientName: "Bestie",
      senderName: "Your Friend",
      message: "Happy New Year! May 2025 bring you joy, success, and endless adventures. Can't wait to celebrate with you!",
      theme: "fireworks"
    });
    console.log("Seeded database with sample card");
  }

  app.post(api.cards.create.path, async (req, res) => {
    try {
      const input = api.cards.create.input.parse(req.body);
      const card = await storage.createCard(input);
      res.status(201).json(card);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.cards.get.path, async (req, res) => {
    const card = await storage.getCard(req.params.id);
    if (!card) {
      return res.status(404).json({ message: 'Card not found' });
    }
    res.json(card);
  });

  app.use('/health', healthRouter);

  return httpServer;
}import express from 'express';

const router = express.Router();

router.get('/health', (req, res) => {
  res.status(200).json({ status: 'up' });
});

export default router;
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { cards } from "@shared/schema";
import { sql } from "drizzle-orm";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed database
  const [countResult] = await db.select({ count: sql<number>`count(*)` }).from(cards);
  if (Number(countResult.count) === 0) {
    await storage.createCard({
      recipientName: "Bestie",
      senderName: "Your Friend",
      message: "Happy New Year! May 2025 bring you joy, success, and endless adventures. Can't wait to celebrate with you!",
      theme: "fireworks"
    });
    console.log("Seeded database with sample card");
  }

  app.post(api.cards.create.path, async (req, res) => {
    try {
      const input = api.cards.create.input.parse(req.body);
      const card = await storage.createCard(input);
      res.status(201).json(card);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.cards.get.path, async (req, res) => {
    const card = await storage.getCard(req.params.id);
    if (!card) {
      return res.status(404).json({ message: 'Card not found' });
    }
    res.json(card);
  });

  return httpServer;
}
