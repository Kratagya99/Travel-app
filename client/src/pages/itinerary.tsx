import { useQuery, useMutation } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapView } from "@/components/map-view";
import { DayTimeline } from "@/components/day-timeline";
import { Share2, Download, Save, DollarSign, Clock, MapPin, ArrowLeft } from "lucide-react";
import type { Itinerary, Activity } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function ItineraryDetail() {
  const [, params] = useRoute("/itinerary/:id");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const itineraryId = params?.id;

  const { data: itinerary, isLoading } = useQuery<Itinerary>({
    queryKey: ['/api/itineraries', itineraryId],
    enabled: !!itineraryId,
  });

  const saveItinerary = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", `/api/itineraries/${itineraryId}/save`, {});
    },
    onSuccess: () => {
      toast({
        title: "Trip saved!",
        description: "Your itinerary has been saved successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/saved-trips'] });
    },
  });

  const shareItinerary = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", `/api/itineraries/${itineraryId}/share`, {});
    },
    onSuccess: (data: any) => {
      navigator.clipboard.writeText(data.shareUrl);
      toast({
        title: "Link copied!",
        description: "Share link has been copied to clipboard.",
      });
    },
  });

  const exportPDF = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", `/api/itineraries/${itineraryId}/export`, {});
    },
    onSuccess: () => {
      toast({
        title: "PDF Downloaded!",
        description: "Your itinerary has been downloaded.",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-12 w-96 mb-8" />
          <div className="grid lg:grid-cols-2 gap-6">
            <Skeleton className="h-96" />
            <Skeleton className="h-96" />
          </div>
        </div>
      </div>
    );
  }

  if (!itinerary) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Itinerary not found</h2>
          <Button onClick={() => setLocation('/plan')}>Create New Plan</Button>
        </div>
      </div>
    );
  }

  // Collect all POIs for map markers
  const markers = itinerary.days.flatMap((day, dayIndex) =>
    day.activities
      .filter(a => a.poi)
      .map((a, actIndex) => ({
        position: [a.poi!.lng, a.poi!.lat] as [number, number],
        label: a.poi!.name,
        type: a.poi!.type,
      }))
  );

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            className="mb-4" 
            onClick={() => window.history.back()}
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Results
          </Button>

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Badge className="mb-3" variant="outline">
                {itinerary.variant} plan
              </Badge>
              <h1 className="text-4xl font-bold mb-2">Your Itinerary</h1>
              <p className="text-muted-foreground">
                {itinerary.days.length} days of adventure
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                onClick={() => saveItinerary.mutate()}
                disabled={saveItinerary.isPending}
                data-testid="button-save"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Trip
              </Button>
              <Button
                variant="outline"
                onClick={() => shareItinerary.mutate()}
                disabled={shareItinerary.isPending}
                data-testid="button-share"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button
                variant="outline"
                onClick={() => exportPDF.mutate()}
                disabled={exportPDF.isPending}
                data-testid="button-export"
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">${itinerary.totalCost}</div>
                <div className="text-sm text-muted-foreground">Total Cost</div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">{itinerary.totalDuration}h</div>
                <div className="text-sm text-muted-foreground">Total Duration</div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">{markers.length}</div>
                <div className="text-sm text-muted-foreground">Destinations</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="timeline" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="timeline" data-testid="tab-timeline">Timeline</TabsTrigger>
            <TabsTrigger value="map" data-testid="tab-map">Map View</TabsTrigger>
          </TabsList>

          <TabsContent value="timeline" className="space-y-6">
            {itinerary.days.map((day, index) => (
              <DayTimeline
                key={index}
                day={day}
                dayNumber={index + 1}
              />
            ))}
          </TabsContent>

          <TabsContent value="map">
            <Card className="p-6">
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-2">Route Overview</h3>
                <p className="text-sm text-muted-foreground">
                  All your destinations and activities on the map
                </p>
              </div>
              <MapView
                markers={markers}
                className="h-[600px]"
              />
            </Card>
          </TabsContent>
        </Tabs>

        {/* Highlights */}
        {itinerary.highlights && itinerary.highlights.length > 0 && (
          <Card className="p-6 mt-8">
            <h3 className="text-xl font-bold mb-4">Trip Highlights</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {itinerary.highlights.map((highlight, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">{highlight}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
