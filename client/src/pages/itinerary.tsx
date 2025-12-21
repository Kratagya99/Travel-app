import { useQuery, useMutation } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapView } from "@/components/map-view";
import { DayTimeline } from "@/components/day-timeline";
import { Save, DollarSign, Clock, MapPin, ArrowLeft } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Itinerary, Activity, Day } from "@shared/schema";

export default function ItineraryDetail() {
  const [, params] = useRoute("/itinerary/:id");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const itineraryId = params?.id;

  // ✅ FETCH ITINERARY (CORRECT ENDPOINT)
  const { data: itinerary, isLoading } = useQuery<Itinerary>({
    queryKey: ["itinerary", itineraryId],
    queryFn: async () => {
      const res = await fetch(`/api/itineraries/${itineraryId}`);
      if (!res.ok) throw new Error("Itinerary not found");
      return res.json();
    },
    enabled: !!itineraryId,
  });

  // ✅ SAVE MUTATION (HOOK ALWAYS DECLARED)
  const saveItinerary = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", "/api/trips", {
        selectedItinerary: itinerary,
      });
    },
    onSuccess: () => {
      toast({
        title: "Trip saved!",
        description: "Your itinerary has been saved successfully.",
      });
    },
  });

  // ⏳ LOADING
  if (isLoading) {
    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-12 w-96 mb-8" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  // ❌ NOT FOUND
  if (!itinerary) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Itinerary not found</h2>
          <Button onClick={() => setLocation("/plan")}>Create New Plan</Button>
        </div>
      </div>
    );
  }

  // 📍 MAP MARKERS
  const markers = itinerary.days.flatMap((day: Day) =>
    day.activities
      .filter((a: Activity) => a.poi)
      .map((a: Activity) => ({
        position: [a.poi!.lng, a.poi!.lat] as [number, number],
        label: a.poi!.name,
        type: a.poi!.type,
      }))
  );

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">

        <Button variant="ghost" onClick={() => window.history.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Results
        </Button>

        <div className="flex justify-between items-center my-6">
          <div>
            <Badge variant="outline">{itinerary.variant} plan</Badge>
            <h1 className="text-4xl font-bold">Your Itinerary</h1>
            <p className="text-muted-foreground">
              {itinerary.days.length} days of adventure
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => saveItinerary.mutate()}
            disabled={saveItinerary.isPending}
          >
            <Save className="w-4 h-4 mr-2" />
            Save Trip
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <DollarSign /> ${itinerary.totalCost}
          </Card>
          <Card className="p-6">
            <Clock /> {itinerary.totalDuration}h
          </Card>
          <Card className="p-6">
            <MapPin /> {markers.length} places
          </Card>
        </div>

        <Tabs defaultValue="timeline">
          <TabsList>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="map">Map</TabsTrigger>
          </TabsList>

          <TabsContent value="timeline">
            {itinerary.days.map((day, i) => (
              <DayTimeline key={i} day={day} dayNumber={i + 1} />
            ))}
          </TabsContent>

          <TabsContent value="map">
            <MapView markers={markers} className="h-[500px]" />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
