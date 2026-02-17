import { sponsors, type Sponsor, type InsertSponsor } from "../shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getSponsors(): Promise<Sponsor[]>;
  addSponsor(sponsor: InsertSponsor): Promise<Sponsor>;
  removeSponsor(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getSponsors(): Promise<Sponsor[]> {
    return await db.select().from(sponsors);
  }

  async addSponsor(insertSponsor: InsertSponsor): Promise<Sponsor> {
    const [sponsor] = await db.insert(sponsors).values(insertSponsor).returning();
    return sponsor;
  }

  async removeSponsor(id: string): Promise<void> {
    await db.delete(sponsors).where(eq(sponsors.id, id));
  }
}

export const storage = new DatabaseStorage();
