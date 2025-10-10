import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, timestamp, integer, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table (for future auth implementation)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Place/Location schema
export const placeSchema = z.object({
  name: z.string(),
  lat: z.number(),
  lng: z.number(),
  placeId: z.string().optional(),
  address: z.string().optional(),
});

export type Place = z.infer<typeof placeSchema>;

// Travelers schema
export const travelersSchema = z.object({
  adults: z.number().min(1),
  children: z.number().min(0).default(0),
});

export type Travelers = z.infer<typeof travelersSchema>;

// Trip preferences
export const tripPreferencesSchema = z.object({
  budget: z.enum(['budget', 'balanced', 'premium']),
  interests: z.array(z.enum(['culture', 'food', 'nature', 'adventure', 'shopping', 'nightlife', 'relaxation'])),
  pace: z.enum(['relaxed', 'normal', 'fast']),
});

export type TripPreferences = z.infer<typeof tripPreferencesSchema>;

// POI (Point of Interest)
export const poiSchema = z.object({
  id: z.string(),
  name: z.string(),
  lat: z.number(),
  lng: z.number(),
  type: z.enum(['attraction', 'restaurant', 'activity', 'landmark']),
  description: z.string().optional(),
  rating: z.number().min(0).max(5),
  price: z.number().optional(),
  duration: z.number(), // in minutes
  openingHours: z.string().optional(),
  imageUrl: z.string().optional(),
  address: z.string().optional(),
});

export type POI = z.infer<typeof poiSchema>;

// Transport leg
export const transportLegSchema = z.object({
  id: z.string(),
  mode: z.enum(['flight', 'train', 'bus', 'car', 'walk']),
  from: placeSchema,
  to: placeSchema,
  departTime: z.string(),
  arriveTime: z.string(),
  duration: z.number(), // in minutes
  cost: z.number(),
  provider: z.string().optional(),
  bookingUrl: z.string().optional(),
});

export type TransportLeg = z.infer<typeof transportLegSchema>;

// Hotel/Accommodation
export const hotelSchema = z.object({
  id: z.string(),
  name: z.string(),
  address: z.string(),
  lat: z.number(),
  lng: z.number(),
  rating: z.number().min(0).max(5),
  pricePerNight: z.number(),
  amenities: z.array(z.string()),
  imageUrl: z.string().optional(),
  bookingUrl: z.string().optional(),
  checkIn: z.string(),
  checkOut: z.string(),
});

export type Hotel = z.infer<typeof hotelSchema>;

// Activity (combines POI visit or meal)
export const activitySchema = z.object({
  id: z.string(),
  type: z.enum(['attraction', 'meal', 'transport', 'hotel']),
  startTime: z.string(),
  endTime: z.string(),
  poi: poiSchema.optional(),
  transport: transportLegSchema.optional(),
  hotel: hotelSchema.optional(),
  notes: z.string().optional(),
});

export type Activity = z.infer<typeof activitySchema>;

// Day in itinerary
export const daySchema = z.object({
  date: z.string(),
  activities: z.array(activitySchema),
});

export type Day = z.infer<typeof daySchema>;

// Complete itinerary
export const itinerarySchema = z.object({
  id: z.string(),
  variant: z.enum(['budget', 'balanced', 'premium']),
  totalCost: z.number(),
  totalDuration: z.number(), // in hours
  days: z.array(daySchema),
  highlights: z.array(z.string()),
});

export type Itinerary = z.infer<typeof itinerarySchema>;

// Trip request
export const tripRequestSchema = z.object({
  origin: placeSchema,
  destinations: z.array(placeSchema).min(1),
  startDate: z.string(),
  endDate: z.string(),
  travelers: travelersSchema,
  preferences: tripPreferencesSchema,
});

export type TripRequest = z.infer<typeof tripRequestSchema>;

// Saved trip
export const savedTripSchema = z.object({
  id: z.string(),
  request: tripRequestSchema,
  selectedItinerary: itinerarySchema.optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type SavedTrip = z.infer<typeof savedTripSchema>;

// Plan response
export const planResponseSchema = z.object({
  planId: z.string(),
  status: z.enum(['processing', 'completed', 'failed']),
  itineraries: z.array(itinerarySchema),
  createdAt: z.string(),
});

export type PlanResponse = z.infer<typeof planResponseSchema>;
