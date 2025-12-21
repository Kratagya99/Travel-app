import type { Express } from "express";
import { createServer, type Server } from "http";

import { registerPlansRoutes } from "./routes/plans";
import { registerItineraryRoutes } from "./routes/itineraries";
import { registerTripRoutes } from "./routes/trips";

export async function registerRoutes(app: Express): Promise<Server> {

  // Prefix all routes with /api
  registerPlansRoutes(app);
  registerItineraryRoutes(app);
  registerTripRoutes(app);
  
  const httpServer = createServer(app);
  return createServer(app);
}
