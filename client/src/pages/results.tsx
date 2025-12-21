import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { DollarSign, Clock, MapPin, Sparkles, Check, Wallet, Scale, Crown } from "lucide-react";
import type { PlanResponse, Itinerary } from "@shared/schema";

export default function Results() {
  const [, params] = useRoute("/results/:planId");
  const [, setLocation] = useLocation();
  const planId = params?.planId;

  const { data: plan, isLoading } = useQuery<PlanResponse>({
  queryKey: ["plan", planId],
  queryFn: async () => {
    const res = await fetch(`/api/plans/${planId}`);
    if (!res.ok) throw new Error("Plan not found");
    return res.json();
  },
  enabled: !!planId,
});


  const getVariantInfo = (variant: string) => {
    const variants: Record<string, { title: string; description: string; Icon: any }> = {
      budget: {
        title: "Budget Explorer",
        description: "Best value with great experiences",
        Icon: Wallet
      },
      balanced: {
        title: "Balanced Adventure", 
        description: "Perfect mix of quality and price",
        Icon: Scale
      },
      premium: {
        title: "Luxury Experience",
        description: "Premium comfort and exclusive experiences",
        Icon: Crown
      }
    };
    return variants[variant] || variants.balanced;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-12 w-96 mx-auto mb-12" />
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-96" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!plan || !plan.itineraries) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Plan not found</h2>
          <Button onClick={() => setLocation('/plan')} data-testid="button-not-found-create">Create New Plan</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-slide-up">
          <Badge className="mb-4" variant="outline" data-testid="badge-ai-generated">
            <Sparkles className="w-3 h-3 mr-1" />
            AI Generated
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Your Personalized Itineraries
          </h1>
          <p className="text-xl text-muted-foreground">
            We've created 3 perfect plans for your trip. Choose your favorite!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {plan.itineraries.map((itinerary: Itinerary, index: number) => {
            const variantInfo = getVariantInfo(itinerary.variant);
            const isRecommended = itinerary.variant === 'balanced';
            const { Icon } = variantInfo;
            
            return (
              <Card
                key={itinerary.id}
                className={`relative p-6 hover-elevate cursor-pointer transition-all ${
                  isRecommended ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setLocation(`/itinerary/${itinerary.id}`)}
                data-testid={`card-itinerary-${itinerary.variant}`}
              >
                {isRecommended && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary" data-testid="badge-recommended">
                    <Check className="w-3 h-3 mr-1" />
                    Recommended
                  </Badge>
                )}

                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{variantInfo.title}</h3>
                  <p className="text-sm text-muted-foreground">{variantInfo.description}</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">Total Cost</span>
                    </div>
                    <div className="font-bold text-lg" data-testid={`text-cost-${itinerary.variant}`}>
                      ${itinerary.totalCost}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Duration</span>
                    </div>
                    <div className="font-bold" data-testid={`text-duration-${itinerary.variant}`}>
                      {itinerary.totalDuration}h
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">Days</span>
                    </div>
                    <div className="font-bold" data-testid={`text-days-${itinerary.variant}`}>
                      {itinerary.days.length}
                    </div>
                  </div>
                </div>

                {itinerary.highlights && itinerary.highlights.length > 0 && (
                  <div>
                    <div className="text-sm font-semibold mb-2">Highlights</div>
                    <ul className="space-y-1">
                      {itinerary.highlights.slice(0, 3).map((highlight, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-0.5">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button className="w-full mt-6" data-testid={`button-view-${itinerary.variant}`}>
                  View Details
                </Button>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button variant="outline" onClick={() => setLocation('/plan')} data-testid="button-create-new">
            Create Different Plan
          </Button>
        </div>
      </div>
    </div>
  );
}
