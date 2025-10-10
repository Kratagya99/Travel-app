import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { CalendarIcon, MapPin, Users, Sparkles, Plus, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import type { TripRequest, Place } from "@shared/schema";

const formSchema = z.object({
  origin: z.object({
    name: z.string().min(1, "Origin is required"),
    lat: z.number(),
    lng: z.number(),
  }),
  destinations: z.array(z.object({
    name: z.string(),
    lat: z.number(),
    lng: z.number(),
  })).min(1, "At least one destination is required"),
  startDate: z.string(),
  endDate: z.string(),
  adults: z.number().min(1),
  children: z.number().min(0),
  budget: z.enum(['budget', 'balanced', 'premium']),
  interests: z.array(z.string()),
  pace: z.enum(['relaxed', 'normal', 'fast']),
});

type FormData = z.infer<typeof formSchema>;

interface PlanningFormProps {
  onSubmit: (data: TripRequest) => void;
  isLoading?: boolean;
}

const interestOptions = [
  { value: 'culture', label: 'Culture & History' },
  { value: 'food', label: 'Food & Dining' },
  { value: 'nature', label: 'Nature & Outdoors' },
  { value: 'adventure', label: 'Adventure' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'nightlife', label: 'Nightlife' },
  { value: 'relaxation', label: 'Relaxation' },
];

export function PlanningForm({ onSubmit, isLoading }: PlanningFormProps) {
  const [step, setStep] = useState(1);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [destinations, setDestinations] = useState<Place[]>([]);
  const [newDestination, setNewDestination] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [budget, setBudget] = useState<'budget' | 'balanced' | 'premium'>('balanced');
  const [pace, setPace] = useState<'relaxed' | 'normal' | 'fast'>('normal');
  const [origin, setOrigin] = useState("");
  const [originData, setOriginData] = useState<Place | null>(null);

  const handleAddDestination = () => {
    if (newDestination.trim()) {
      // Mock geocoding - in real app would use API
      setDestinations([...destinations, {
        name: newDestination,
        lat: 40.7128 + Math.random() * 10,
        lng: -74.0060 + Math.random() * 10,
      }]);
      setNewDestination("");
    }
  };

  const handleRemoveDestination = (index: number) => {
    setDestinations(destinations.filter((_, i) => i !== index));
  };

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSetOrigin = () => {
    if (origin.trim()) {
      setOriginData({
        name: origin,
        lat: 40.7128,
        lng: -74.0060,
      });
    }
  };

  const handleSubmit = () => {
    if (!originData || !startDate || !endDate || destinations.length === 0) {
      return;
    }

    const tripRequest: TripRequest = {
      origin: originData,
      destinations,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      travelers: {
        adults,
        children,
      },
      preferences: {
        budget,
        interests: selectedInterests as any,
        pace,
      },
    };

    onSubmit(tripRequest);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Step Indicator */}
      <div className="flex items-center justify-center mb-12">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors",
              step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              {s}
            </div>
            {s < 3 && <div className={cn(
              "w-24 h-1 mx-2",
              step > s ? "bg-primary" : "bg-muted"
            )} />}
          </div>
        ))}
      </div>

      <Card className="p-8">
        {/* Step 1: Trip Details */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold mb-2">Where are you going?</h2>
              <p className="text-muted-foreground">Start planning your perfect trip</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="origin">From</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    id="origin"
                    placeholder="Enter your origin city"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSetOrigin()}
                    data-testid="input-origin"
                  />
                  <Button onClick={handleSetOrigin} variant="secondary" data-testid="button-set-origin">
                    <MapPin className="w-4 h-4" />
                  </Button>
                </div>
                {originData && (
                  <p className="text-sm text-muted-foreground mt-1">✓ {originData.name}</p>
                )}
              </div>

              <div>
                <Label htmlFor="destination">To</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    id="destination"
                    placeholder="Enter destination"
                    value={newDestination}
                    onChange={(e) => setNewDestination(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddDestination()}
                    data-testid="input-destination"
                  />
                  <Button onClick={handleAddDestination} variant="secondary" data-testid="button-add-destination">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {destinations.map((dest, i) => (
                    <Badge key={i} variant="secondary" className="pl-3 pr-2 py-1">
                      {dest.name}
                      <button
                        onClick={() => handleRemoveDestination(i)}
                        className="ml-2 hover-elevate rounded-full"
                        data-testid={`button-remove-destination-${i}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Start Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left mt-1"
                        data-testid="button-start-date"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {startDate ? format(startDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={setStartDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <Label>End Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left mt-1"
                        data-testid="button-end-date"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {endDate ? format(endDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={endDate}
                        onSelect={setEndDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Adults</Label>
                  <div className="flex items-center gap-4 mt-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      data-testid="button-adults-decrease"
                    >
                      -
                    </Button>
                    <span className="text-xl font-semibold w-8 text-center" data-testid="text-adults">{adults}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setAdults(adults + 1)}
                      data-testid="button-adults-increase"
                    >
                      +
                    </Button>
                  </div>
                </div>

                <div>
                  <Label>Children</Label>
                  <div className="flex items-center gap-4 mt-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      data-testid="button-children-decrease"
                    >
                      -
                    </Button>
                    <span className="text-xl font-semibold w-8 text-center" data-testid="text-children">{children}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setChildren(children + 1)}
                      data-testid="button-children-increase"
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={() => setStep(2)}
              disabled={!originData || destinations.length === 0 || !startDate || !endDate}
              data-testid="button-next-step-1"
            >
              Next: Preferences
            </Button>
          </div>
        )}

        {/* Step 2: Preferences */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold mb-2">What do you enjoy?</h2>
              <p className="text-muted-foreground">Help us personalize your itinerary</p>
            </div>

            <div>
              <Label className="text-base">Budget Style</Label>
              <div className="grid grid-cols-3 gap-3 mt-3">
                {(['budget', 'balanced', 'premium'] as const).map((b) => (
                  <Button
                    key={b}
                    variant={budget === b ? "default" : "outline"}
                    onClick={() => setBudget(b)}
                    className="capitalize"
                    data-testid={`button-budget-${b}`}
                  >
                    {b}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-base">Travel Interests</Label>
              <div className="flex flex-wrap gap-2 mt-3">
                {interestOptions.map((interest) => (
                  <Badge
                    key={interest.value}
                    variant={selectedInterests.includes(interest.value) ? "default" : "outline"}
                    className="cursor-pointer px-4 py-2"
                    onClick={() => toggleInterest(interest.value)}
                    data-testid={`badge-interest-${interest.value}`}
                  >
                    {interest.label}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-base">Travel Pace</Label>
              <div className="grid grid-cols-3 gap-3 mt-3">
                {(['relaxed', 'normal', 'fast'] as const).map((p) => (
                  <Button
                    key={p}
                    variant={pace === p ? "default" : "outline"}
                    onClick={() => setPace(p)}
                    className="capitalize"
                    data-testid={`button-pace-${p}`}
                  >
                    {p}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1" data-testid="button-back-step-2">
                Back
              </Button>
              <Button onClick={() => setStep(3)} className="flex-1" data-testid="button-next-step-2">
                Next: Review
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold mb-2">Review Your Trip</h2>
              <p className="text-muted-foreground">Everything look good?</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium">Route</div>
                  <div className="text-sm text-muted-foreground">
                    {originData?.name} → {destinations.map(d => d.name).join(' → ')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <CalendarIcon className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium">Dates</div>
                  <div className="text-sm text-muted-foreground">
                    {startDate && format(startDate, "MMM d")} - {endDate && format(endDate, "MMM d, yyyy")}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <Users className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium">Travelers</div>
                  <div className="text-sm text-muted-foreground">
                    {adults} {adults === 1 ? 'Adult' : 'Adults'}
                    {children > 0 && `, ${children} ${children === 1 ? 'Child' : 'Children'}`}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <Sparkles className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium">Preferences</div>
                  <div className="text-sm text-muted-foreground capitalize">
                    {budget} budget • {pace} pace
                    {selectedInterests.length > 0 && ` • ${selectedInterests.join(', ')}`}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(2)} className="flex-1" data-testid="button-back-step-3">
                Back
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1"
                size="lg"
                disabled={isLoading}
                data-testid="button-generate-itinerary"
              >
                {isLoading ? (
                  "Generating..."
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Itineraries
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
