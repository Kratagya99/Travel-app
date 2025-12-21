import {
  type User,
  type InsertUser,
  type PlanResponse,
  type SavedTrip,
} from "@shared/schema";
import { randomUUID } from "crypto";

// extend this interface with all CRUD you need in memory
export interface IStorage {
  // users (future auth)
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // trip plans (results of /api/plan)
  savePlan(plan: PlanResponse): Promise<void>;
  getPlan(planId: string): Promise<PlanResponse | undefined>;

  // saved trips (user saved itineraries)
  saveTrip(trip: Omit<SavedTrip, "id" | "createdAt" | "updatedAt">): Promise<SavedTrip>;
  getTrip(id: string): Promise<SavedTrip | undefined>;
  listTrips(): Promise<SavedTrip[]>;
  deleteTrip(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private plans: Map<string, PlanResponse>;
  private trips: Map<string, SavedTrip>;

  constructor() {
    this.users = new Map();
    this.plans = new Map();
    this.trips = new Map();
  }

  // ---------- Users ----------

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // ---------- Plans ----------

  async savePlan(plan: PlanResponse): Promise<void> {
    this.plans.set(plan.planId, plan);
  }

  async getPlan(planId: string): Promise<PlanResponse | undefined> {
    return this.plans.get(planId);
  }

  // ---------- Saved Trips ----------

  async saveTrip(
    data: Omit<SavedTrip, "id" | "createdAt" | "updatedAt">,
  ): Promise<SavedTrip> {
    const id = randomUUID();
    const now = new Date().toISOString();

    const trip: SavedTrip = {
      id,
      createdAt: now,
      updatedAt: now,
      ...data,
    };

    this.trips.set(id, trip);
    return trip;
  }

  async getTrip(id: string): Promise<SavedTrip | undefined> {
    return this.trips.get(id);
  }

  async listTrips(): Promise<SavedTrip[]> {
    return Array.from(this.trips.values());
  }

  async deleteTrip(id: string): Promise<void> {
    this.trips.delete(id);
  }
}

export const storage = new MemStorage();
