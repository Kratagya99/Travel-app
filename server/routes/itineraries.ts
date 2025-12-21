import type { Express } from "express";
import { plans } from "./plans";
import type { Itinerary, PlanResponse } from "@shared/schema";

export function registerItineraryRoutes(app: Express) {
  app.get("/api/itineraries/:id", (req, res) => {
    const itineraryId = req.params.id;

    let foundItinerary: Itinerary | undefined;

    plans.forEach((plan: PlanResponse) => {
      const match = plan.itineraries.find(
        (it: Itinerary) => it.id === itineraryId
      );

      if (match) {
        foundItinerary = match;
      }
    });

    if (foundItinerary) {
      return res.json(foundItinerary);
    }

    return res.status(404).json({ message: "Itinerary not found" });
  });
}
