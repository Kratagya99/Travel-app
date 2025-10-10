import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Calendar, Users, Trash2 } from "lucide-react";
import type { SavedTrip } from "@shared/schema";
import { format } from "date-fns";

export default function SavedTrips() {
  const [, setLocation] = useLocation();

  const { data: trips, isLoading } = useQuery<SavedTrip[]>({
    queryKey: ['/api/saved-trips'],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-12 w-64 mb-8" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-64" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!trips || trips.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h2 className="text-3xl font-bold mb-4">No Saved Trips Yet</h2>
          <p className="text-muted-foreground mb-8">
            Start planning your next adventure and save your itineraries here
          </p>
          <Button onClick={() => setLocation('/plan')} size="lg" data-testid="button-start-planning">
            Start Planning
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Saved Trips</h1>
            <p className="text-muted-foreground">Your travel plans and itineraries</p>
          </div>
          <Button onClick={() => setLocation('/plan')} data-testid="button-new-trip">
            New Trip
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <Card
              key={trip.id}
              className="p-6 hover-elevate cursor-pointer"
              onClick={() => trip.selectedItinerary && setLocation(`/itinerary/${trip.selectedItinerary.id}`)}
              data-testid={`card-trip-${trip.id}`}
            >
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-xl">
                    {trip.request.destinations.map(d => d.name).join(', ')}
                  </h3>
                  {trip.selectedItinerary && (
                    <Badge variant="outline">{trip.selectedItinerary.variant}</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  From {trip.request.origin.name}
                </p>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {format(new Date(trip.request.startDate), "MMM d")} - {format(new Date(trip.request.endDate), "MMM d, yyyy")}
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  {trip.request.travelers.adults} {trip.request.travelers.adults === 1 ? 'Adult' : 'Adults'}
                  {trip.request.travelers.children > 0 && `, ${trip.request.travelers.children} ${trip.request.travelers.children === 1 ? 'Child' : 'Children'}`}
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {trip.request.destinations.length} {trip.request.destinations.length === 1 ? 'Destination' : 'Destinations'}
                </div>
              </div>

              {trip.selectedItinerary && (
                <div className="pt-4 border-t flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-muted-foreground">Total: </span>
                    <span className="font-bold">${trip.selectedItinerary.totalCost}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle delete
                    }}
                    data-testid={`button-delete-${trip.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
