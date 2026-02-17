import express from "express";
import { storage } from "./storage";
import { insertSponsorSchema } from "../shared/schema";

export function registerRoutes(app: express.Express) {
  app.get("/api/sponsors", async (_req, res) => {
    try {
      const sponsors = await storage.getSponsors();
      res.json(sponsors);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch sponsors" });
    }
  });

  app.post("/api/sponsors", async (req, res) => {
    try {
      const result = insertSponsorSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error });
      }
      const sponsor = await storage.addSponsor(result.data);
      res.json(sponsor);
    } catch (error) {
      res.status(500).json({ error: "Failed to add sponsor" });
    }
  });

  app.delete("/api/sponsors/:id", async (req, res) => {
    try {
      await storage.removeSponsor(req.params.id);
      res.sendStatus(204);
    } catch (error) {
      res.status(500).json({ error: "Failed to remove sponsor" });
    }
  });
}
