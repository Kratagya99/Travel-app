import { useState } from "react";
import { useLocation } from "wouter";
import { PlanningForm } from "@/components/planning-form";
import type { TripRequest } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Plan() {
  const [, setLocation] = useLocation();

  const createPlan = useMutation({
    mutationFn: async (data: TripRequest) => {
      return apiRequest("POST", "/api/plans", data);
    },
    onSuccess: (data: any) => {
      setLocation(`/results/${data.planId}`);
    },
  });

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Plan Your Trip
          </h1>
          <p className="text-xl text-muted-foreground">
            Tell us about your dream destination and we'll create the perfect itinerary
          </p>
        </div>

        <PlanningForm
          onSubmit={(data) => createPlan.mutate(data)}
          isLoading={createPlan.isPending}
        />
      </div>
    </div>
  );
}
