import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const parsed = insertContactSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ 
          error: "Invalid request", 
          details: parsed.error.flatten() 
        });
      }
      const inquiry = await storage.createContactInquiry(parsed.data);
      return res.status(201).json({ success: true, id: inquiry.id });
    } catch (err) {
      console.error("Contact form error:", err);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const inquiries = await storage.getContactInquiries();
      return res.json(inquiries);
    } catch (err) {
      console.error("Get contacts error:", err);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}
