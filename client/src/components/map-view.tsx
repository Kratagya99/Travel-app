import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import type { Place, POI } from '@shared/schema';
import 'mapbox-gl/dist/mapbox-gl.css';

interface MapViewProps {
  center?: Place;
  markers?: Array<{ position: [number, number]; label: string; type?: string }>;
  route?: Array<[number, number]>;
  className?: string;
}

// Use a public token or mock for development
const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw';

export function MapView({ center, markers = [], route, className = '' }: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    const centerCoords: [number, number] = center 
      ? [center.lng, center.lat] 
      : [-74.006, 40.7128]; // Default to NYC

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: centerCoords,
      zoom: 12,
      accessToken: MAPBOX_TOKEN,
    });

    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    if (!map.current) return;

    // Clear existing markers
    const existingMarkers = document.querySelectorAll('.mapboxgl-marker');
    existingMarkers.forEach(marker => marker.remove());

    // Add new markers
    markers.forEach((marker, index) => {
      const el = document.createElement('div');
      el.className = 'w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-white shadow-lg';
      el.textContent = (index + 1).toString();

      new mapboxgl.Marker(el)
        .setLngLat(marker.position)
        .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(`<strong>${marker.label}</strong>`))
        .addTo(map.current!);
    });

    // Fit bounds to markers if present
    if (markers.length > 0) {
      const bounds = new mapboxgl.LngLatBounds();
      markers.forEach(marker => bounds.extend(marker.position as [number, number]));
      map.current.fitBounds(bounds, { padding: 50, maxZoom: 14 });
    } else if (center) {
      map.current.flyTo({ center: [center.lng, center.lat], zoom: 12 });
    }
  }, [markers, center]);

  useEffect(() => {
    if (!map.current || !route || route.length === 0) return;

    map.current.on('load', () => {
      // Add route line
      if (map.current!.getSource('route')) {
        map.current!.removeLayer('route');
        map.current!.removeSource('route');
      }

      map.current!.addSource('route', {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: route,
          },
        },
      });

      map.current!.addLayer({
        id: 'route',
        type: 'line',
        source: 'route',
        layout: {
          'line-join': 'round',
          'line-cap': 'round',
        },
        paint: {
          'line-color': 'hsl(var(--primary))',
          'line-width': 3,
        },
      });
    });
  }, [route]);

  return (
    <div 
      ref={mapContainer} 
      className={`w-full h-full rounded-lg overflow-hidden ${className}`}
      data-testid="map-view"
    />
  );
}
