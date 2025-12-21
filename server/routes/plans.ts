import type { Express } from "express";
import { randomUUID } from "crypto";
import type { TripRequest, PlanResponse, Itinerary } from "@shared/schema";

export const plans = new Map<string, PlanResponse>();

export function registerPlansRoutes(app: Express) {

  // Create plan
  app.post("/api/plans", async (req, res) => {
    const request: TripRequest = req.body;

    const planId = randomUUID();

    // Create 3 fake itineraries (placeholder)
    const itineraries: Itinerary[] = [
      {
        id: randomUUID(),
        variant: "budget",
        totalCost: 500,
        totalDuration: 30,
        days: [],
        highlights: ["Budget-friendly trip", "Essential attractions"]
      },
      {
        id: randomUUID(),
        variant: "balanced",
        totalCost: 800,
        totalDuration: 35,
        days: [],
        highlights: ["Optimized route", "Balanced comfort and cost"]
      },
      {
        id: randomUUID(),
        variant: "premium",
        totalCost: 1500,
        totalDuration: 40,
        days: [],
        highlights: ["Luxury stay", "Exclusive experiences"]
      }
    ];

    const plan: PlanResponse = {
      planId,
      status: "completed",
      itineraries,
      createdAt: new Date().toISOString()
    };

    plans.set(planId, plan);

    res.json({ planId });
  });

  // Get plan
  app.get("/api/plans/:planId", (req, res) => {
    const plan = plans.get(req.params.planId);
    if (!plan) return res.status(404).json({ message: "Plan not found" });
    res.json(plan);
  });
}
