import crypto from "crypto";

type User = {
  id: string;
  name?: string;
  phone?: string;
  preferred_language?: string;
  location?: { lat: number; lon: number } | null;
  created_at: string;
};

class MemoryStore {
  users = new Map<string, User>();
  soilReports: any[] = [];
  marketPrices: any[] = [];
  pestReports: any[] = [];
  feedback: any[] = [];
}

const mem = new MemoryStore();

export async function saveUser(user: Partial<User>) {
  const id = user.id || crypto.randomUUID();
  const existing = mem.users.get(id) || {
    id,
    created_at: new Date().toISOString(),
    location: null,
  };
  const updated = { ...existing, ...user } as User;
  mem.users.set(id, updated);
  return updated;
}

export async function upsertMarketPrices(items: any[]) {
  mem.marketPrices = items;
}

export async function getMarketPrices() {
  return mem.marketPrices;
}

export async function addSoilReport(report: any) {
  mem.soilReports.push(report);
  return report;
}

export async function addPestReport(report: any) {
  mem.pestReports.push(report);
  return report;
}

export async function addFeedback(item: any) {
  mem.feedback.push(item);
  return item;
}
