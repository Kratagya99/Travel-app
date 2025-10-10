# TripCraft - AI Travel Planner

## Overview
A comprehensive travel planning web application that generates optimized trip itineraries with transportation, accommodation, attractions, and dining options. Built with React, TypeScript, Express, and in-memory storage for MVP.

## Project Status
**Current Phase:** MVP Development
- ✅ Task 1: Schema & Frontend Complete
- 🔄 Task 2: Backend Implementation (Next)
- ⏳ Task 3: Integration & Testing (Pending)

## Features Implemented

### Frontend (Completed)
1. **Landing Page**
   - Hero section with compelling CTA
   - How It Works section
   - Featured destinations showcase
   - Social proof stats
   - Mobile-responsive design

2. **Planning Form** (Multi-step)
   - Step 1: Trip details (origin, destinations, dates, travelers)
   - Step 2: Preferences (budget, interests, pace)
   - Step 3: Review and generate
   - Location autocomplete (mock for MVP)
   - Date range picker
   - Interest tag selection

3. **Results Page**
   - Display 3 itinerary variants (Budget, Balanced, Premium)
   - Cost and duration comparison
   - Trip highlights preview
   - Select and view detailed itinerary

4. **Itinerary Detail Page**
   - Day-by-day timeline view
   - Interactive map with POI markers
   - Activity cards with booking links
   - Save, share, and export functionality
   - Cost summary breakdown

5. **Saved Trips Page**
   - List of saved itineraries
   - Trip management
   - Quick access to past plans

6. **Global Features**
   - Dark mode support with theme toggle
   - Responsive navigation header
   - Toast notifications
   - Loading states and skeletons
   - Professional travel-themed UI

## Data Schema

### Core Types
- **Place**: Location with lat/lng coordinates
- **Travelers**: Adults and children count
- **TripPreferences**: Budget, interests, pace
- **POI**: Points of interest (attractions, restaurants)
- **TransportLeg**: Flight, train, bus, car details
- **Hotel**: Accommodation information
- **Activity**: Combines POI, transport, or hotel
- **Day**: Collection of activities for one day
- **Itinerary**: Complete trip plan with days and costs
- **TripRequest**: User input for planning
- **SavedTrip**: Persisted trip data

## Tech Stack

### Frontend
- React 18 with TypeScript
- Wouter for routing
- TanStack Query for state management
- Shadcn UI components
- Tailwind CSS for styling
- Mapbox GL for maps
- date-fns for date handling

### Backend (To be implemented)
- Express.js with TypeScript
- In-memory storage (MemStorage)
- Mock data generators
- Greedy itinerary planner algorithm

### Design System
- Primary Color: `hsl(14 88% 45%)` - Deep teal
- Secondary: Sky blue for accents
- Accent: `hsl(30 100% 50%)` - Warm orange
- Font: Inter (sans-serif)
- Dark mode support

## API Endpoints (Planned)

- `POST /api/plans` - Create new trip plan
- `GET /api/plans/:planId` - Get plan status/results
- `GET /api/itineraries/:id` - Get itinerary details
- `POST /api/itineraries/:id/save` - Save itinerary
- `POST /api/itineraries/:id/share` - Generate share link
- `POST /api/itineraries/:id/export` - Export to PDF
- `GET /api/saved-trips` - List saved trips

## Next Steps

1. **Backend Implementation**
   - Create mock data generators (flights, hotels, POIs, restaurants)
   - Implement greedy planner algorithm
   - Build API routes
   - Update storage interface

2. **Integration**
   - Connect frontend to backend APIs
   - Add error handling and validation
   - Implement real-time updates
   - Test all user flows

3. **Future Enhancements** (Post-MVP)
   - Real API integrations (Google Maps, Skyscanner, Booking.com)
   - User authentication
   - PostgreSQL database
   - Drag-and-drop itinerary editing
   - PDF export functionality
   - Price alerts and notifications

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
client/
  src/
    components/       # Reusable UI components
      ui/            # Shadcn components
      planning-form.tsx
      map-view.tsx
      day-timeline.tsx
      header.tsx
      theme-provider.tsx
    pages/           # Route pages
      home.tsx
      plan.tsx
      results.tsx
      itinerary.tsx
      saved.tsx
    lib/             # Utilities
    index.css        # Global styles
    App.tsx          # Main app component

server/
  routes.ts          # API routes
  storage.ts         # Data storage interface

shared/
  schema.ts          # Shared types and schemas
```

## Design Guidelines
See `design_guidelines.md` for comprehensive design system documentation including:
- Color palette (light/dark modes)
- Typography scale
- Component patterns
- Layout guidelines
- Responsive behavior
- Accessibility standards

## Recent Changes
- ✅ Completed comprehensive data schema
- ✅ Built all frontend pages and components
- ✅ Implemented dark mode with theme toggle
- ✅ Added Mapbox integration for maps
- ✅ Created multi-step planning form
- ✅ Designed itinerary detail view with timeline
- ✅ Added responsive header navigation
