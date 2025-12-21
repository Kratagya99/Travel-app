import type { Express } from "express";
import { randomUUID } from "crypto";
import type { SavedTrip } from "@shared/schema";

const savedTrips = new Map<string, SavedTrip>();

export function registerTripRoutes(app: Express) {

  // Save trip
  app.post("/api/trips", (req, res) => {
    const id = randomUUID();
    const now = new Date().toISOString();

    const trip: SavedTrip = {
      id,
      createdAt: now,
      updatedAt: now,
      request: req.body.request,
      selectedItinerary: req.body.selectedItinerary
    };

    savedTrips.set(id, trip);
    res.json({ id });
  });

  // Get saved trip
  app.get("/api/trips/:id", (req, res) => {
    const trip = savedTrips.get(req.params.id);
    if (!trip) return res.status(404).json({ message: "Trip not found" });
    res.json(trip);
  });

  // Get all saved trips
  app.get("/api/saved-trips", (_req, res) => {
    res.json(Array.from(savedTrips.values()));
  });

  // Delete saved trip
  app.delete("/api/saved-trips/:id", (req, res) => {
    const success = savedTrips.delete(req.params.id);
    res.json({ success });
  });
}
