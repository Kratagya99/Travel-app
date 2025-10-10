import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plane, MapPin, Hotel, UtensilsCrossed, Clock, DollarSign, GripVertical, ExternalLink, Star } from "lucide-react";
import type { Activity, Day } from "@shared/schema";
import { format } from "date-fns";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface DayTimelineProps {
  day: Day;
  dayNumber: number;
  onActivityClick?: (activity: Activity) => void;
  onReorder?: (activities: Activity[]) => void;
}

const getActivityIcon = (type: string) => {
  const icons = {
    transport: Plane,
    hotel: Hotel,
    meal: UtensilsCrossed,
    attraction: MapPin,
  };
  return icons[type as keyof typeof icons] || MapPin;
};

const getActivityColor = (type: string) => {
  const colors = {
    transport: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
    hotel: "bg-purple-500/10 text-purple-700 dark:text-purple-300",
    meal: "bg-orange-500/10 text-orange-700 dark:text-orange-300",
    attraction: "bg-green-500/10 text-green-700 dark:text-green-300",
  };
  return colors[type as keyof typeof colors] || colors.attraction;
};

interface SortableActivityProps {
  activity: Activity;
  index: number;
  isLast: boolean;
  onClick?: (activity: Activity) => void;
}

function SortableActivity({ activity, index, isLast, onClick }: SortableActivityProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: activity.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const Icon = getActivityIcon(activity.type);
  const colorClass = getActivityColor(activity.type);
  const data = activity.poi || activity.transport || activity.hotel;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex gap-4 group relative hover-elevate rounded-lg p-4 -mx-4 cursor-pointer"
      onClick={() => onClick?.(activity)}
      data-testid={`activity-${activity.type}-${index}`}
    >
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[1.875rem] top-14 bottom-0 w-px bg-border" />
      )}

      {/* Time and icon */}
      <div className="flex flex-col items-center gap-2 min-w-[4rem]">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${colorClass}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="text-sm font-medium text-center">
          {format(new Date(activity.startTime), "HH:mm")}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div className="flex-1">
            <h4 className="font-semibold text-lg mb-1">
              {data && 'name' in data ? data.name : 'Activity'}
            </h4>
            {activity.type === 'attraction' && activity.poi && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {activity.poi.description || activity.poi.address}
              </p>
            )}
            {activity.type === 'transport' && activity.transport && (
              <p className="text-sm text-muted-foreground">
                {activity.transport.from.name} → {activity.transport.to.name}
              </p>
            )}
            {activity.type === 'hotel' && activity.hotel && (
              <p className="text-sm text-muted-foreground">
                {activity.hotel.address}
              </p>
            )}
          </div>

          <div className="text-right shrink-0">
            {data && 'price' in data && data.price && (
              <div className="flex items-center gap-1 text-sm font-medium">
                <DollarSign className="w-4 h-4" />
                {data.price}
              </div>
            )}
            {data && 'cost' in data && (
              <div className="flex items-center gap-1 text-sm font-medium">
                <DollarSign className="w-4 h-4" />
                {data.cost}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {data && 'duration' in data && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {data.duration} min
            </div>
          )}
          {data && 'rating' in data && (
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              {data.rating}
            </div>
          )}
          {activity.type === 'attraction' && activity.poi?.openingHours && (
            <Badge variant="outline" className="text-xs">
              {activity.poi.openingHours}
            </Badge>
          )}
        </div>

        {(activity.type === 'hotel' && activity.hotel?.bookingUrl) ||
         (activity.type === 'transport' && activity.transport?.bookingUrl) ? (
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-3"
            onClick={(e) => {
              e.stopPropagation();
              const url = activity.hotel?.bookingUrl || activity.transport?.bookingUrl;
              if (url) window.open(url, '_blank');
            }}
            data-testid={`button-book-${activity.type}`}
          >
            <ExternalLink className="w-3 h-3 mr-1" />
            Book Now
          </Button>
        ) : null}
      </div>

      {/* Drag handle */}
      <div 
        className="opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
        {...attributes}
        {...listeners}
        data-testid={`drag-handle-${activity.id}`}
      >
        <GripVertical className="w-5 h-5 text-muted-foreground" />
      </div>
    </div>
  );
}

export function DayTimeline({ day, dayNumber, onActivityClick, onReorder }: DayTimelineProps) {
  const [activities, setActivities] = useState(day.activities);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = activities.findIndex((a) => a.id === active.id);
      const newIndex = activities.findIndex((a) => a.id === over.id);

      const newActivities = arrayMove(activities, oldIndex, newIndex);
      setActivities(newActivities);
      onReorder?.(newActivities);
    }
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold">Day {dayNumber}</h3>
          <p className="text-sm text-muted-foreground">
            {format(new Date(day.date), "EEEE, MMMM d, yyyy")}
          </p>
        </div>
        <Badge variant="outline" data-testid={`badge-activity-count-day-${dayNumber}`}>
          {activities.length} activities
        </Badge>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={activities.map(a => a.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <SortableActivity
                key={activity.id}
                activity={activity}
                index={index}
                isLast={index === activities.length - 1}
                onClick={onActivityClick}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </Card>
  );
}
