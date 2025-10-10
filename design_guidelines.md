# Travel Planner App - Design Guidelines

## Design Approach: Reference-Based (Travel Industry Leaders)

**Primary References:** Airbnb (visual storytelling, card design), Booking.com (search/results patterns), Google Maps (mapping interface), Notion (interactive editing)

**Design Philosophy:** Balance inspirational travel imagery with functional trip planning tools. Create an interface that makes complex itinerary data feel approachable and exciting.

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 14 88% 45% (Deep teal - trust, travel, exploration)
- Primary Hover: 14 88% 38%
- Secondary: 195 100% 40% (Sky blue - optimism, adventure)
- Accent: 30 100% 50% (Warm orange - calls-to-action, energy)
- Background: 0 0% 100% (Pure white)
- Surface: 210 20% 98% (Subtle warm gray for cards)
- Text Primary: 220 20% 20% (Near black)
- Text Secondary: 220 10% 45% (Medium gray)
- Border: 220 13% 91%

**Dark Mode:**
- Primary: 14 82% 55%
- Secondary: 195 90% 50%
- Accent: 30 100% 60%
- Background: 220 18% 12% (Deep navy-gray)
- Surface: 220 16% 16% (Elevated surface)
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 65%
- Border: 220 13% 25%

**Status Colors:**
- Success: 142 76% 36% (Green for confirmed bookings)
- Warning: 38 92% 50% (Amber for price alerts)
- Error: 0 84% 60% (Red for unavailable)
- Info: 217 91% 60% (Blue for tips/suggestions)

### B. Typography

**Font Stack:** 
- Primary: 'Inter', system-ui, sans-serif (body, UI elements)
- Display: 'Cal Sans' or 'DM Sans', sans-serif (headings, hero)

**Type Scale:**
- Hero Display: text-6xl md:text-7xl lg:text-8xl, font-bold, tracking-tight
- Page Heading: text-4xl md:text-5xl, font-bold
- Section Heading: text-2xl md:text-3xl, font-semibold
- Card Title: text-xl font-semibold
- Body Large: text-lg, font-normal
- Body: text-base, font-normal
- Small: text-sm
- Caption: text-xs, text-secondary

### C. Layout System

**Spacing Primitives:** Consistent use of 4, 8, 12, 16, 24, 32, 48, 64 (Tailwind: 1, 2, 3, 4, 6, 8, 12, 16)

**Container Widths:**
- Hero/Full-width: w-full with max-w-screen-2xl mx-auto px-4 md:px-8
- Content: max-w-7xl mx-auto px-4 md:px-6 lg:px-8
- Form/Text: max-w-4xl mx-auto
- Narrow: max-w-2xl mx-auto

**Grid Systems:**
- Search Results: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Itinerary Timeline: Single column with nested time-based layout
- Hotel/Activity Cards: grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4

### D. Component Library

**Navigation:**
- Sticky header with logo, search shortcuts, user menu
- Breadcrumb navigation for multi-step planning
- Tab navigation for switching between plan variants (Cheapest/Balanced/Comfort)

**Search & Input:**
- Large autocomplete location inputs with map pins
- Date range picker with calendar visualization
- Stepper for travelers count
- Tag-based preference selector (pills with checkboxes)
- Budget slider with currency display

**Cards:**
- Destination cards: Image top, content overlay, hover lift effect
- Hotel cards: Horizontal layout with image left, details right, booking CTA
- Activity cards: Compact with icon, time badge, duration, description
- Itinerary day cards: Expandable accordion with timeline visualization

**Data Display:**
- Timeline view: Vertical line with time markers, activity nodes
- Map integration: Full-bleed maps with overlay controls, POI markers
- Cost breakdown: Table with line items, totals with emphasis
- Transport segments: Icon + mode + time + duration in horizontal layout

**Interactive Elements:**
- Primary buttons: Solid primary color, white text, rounded-lg, shadow-md on hover
- Secondary buttons: Outline with border-2, primary text
- Icon buttons: Circular, ghost style for actions (edit, delete, share)
- Drag handles: Vertical dots icon for reordering itinerary items

**Modals & Overlays:**
- Full-screen mobile, centered desktop (max-w-4xl)
- Slide-over panel for editing itinerary details
- Toast notifications for save/share confirmations

**Maps & Visualization:**
- Interactive map with route polylines in primary color
- POI markers with numbered pins matching timeline
- Zoom controls, layer toggle (satellite/map)

### E. Animations & Transitions

**Micro-interactions:**
- Card hover: transform scale-105, shadow-xl (150ms ease-out)
- Button press: transform scale-95 (100ms)
- Tab switch: Smooth content fade (200ms)

**Page Transitions:**
- Route changes: Fade effect (300ms)
- Modal open: Scale from 95% to 100% with fade (200ms)

**Loading States:**
- Skeleton screens for search results
- Progress indicator for itinerary generation (with percentage/steps)
- Shimmer effect on placeholder cards

---

## Page-Specific Layouts

### Landing Page (Marketing)
**Structure:** Hero → How It Works → Featured Destinations → Social Proof → CTA

**Hero Section:**
- Full-width (100vh on desktop, 85vh mobile)
- Large hero image: Stunning travel destination (beach, mountains, cityscape)
- Overlay: Dark gradient (bottom to top, from black/70% to transparent)
- Centered content: Display heading "Plan Your Perfect Trip in Minutes" + subtitle + large search widget
- Search widget: White surface card with shadow-2xl, inputs for origin, destination, dates, GO button

**Features (How It Works):** 
- 3-column grid on desktop, stack on mobile
- Icon top, heading, description per card
- Icons: Simplified line illustrations in primary color

**Featured Destinations:**
- Grid of destination cards with images
- Image with text overlay (destination name, starting price)
- Hover: Slight zoom on image

**Social Proof:**
- Stats bar: "10,000+ trips planned" "4.8★ average rating" "50+ countries"
- Testimonial cards in 2-column grid

### Planning Interface (Main App)

**Search Form (Step 1):**
- Two-column layout on desktop: Left = form, Right = preview map
- Form sections: Origin/Destination (autocomplete), Dates (range picker), Travelers (stepper), Preferences (tag pills), Budget (slider)
- Sticky CTA button at bottom

**Results View (Step 2):**
- Top: Filter bar (sort by: cheapest, fastest, highest-rated)
- 3 plan cards side-by-side on desktop showing variants
- Each card: Summary stats (total cost, duration, highlights) + View Details CTA
- Mobile: Swipeable carousel

**Itinerary Detail (Step 3):**
- Split view: Map left (40%), Timeline right (60%) on desktop
- Mobile: Tabs to switch map/timeline
- Timeline: Days as expandable sections, activities as draggable cards with time slots
- Each activity card: Icon, name, duration badge, cost, action menu (replace, remove)
- Footer: Total cost summary + Save/Share/Export buttons

**Interactive Editor:**
- Slide-over panel for searching/adding POIs
- Inline editing for times and notes
- Auto-recalculation of travel times and costs
- Confirmation modals for destructive actions

### User Dashboard
- Saved trips grid (card layout)
- Trip card: Thumbnail image, destination, dates, status (draft/confirmed)
- Quick actions: Continue editing, View details, Share, Delete

---

## Images & Visual Assets

**Hero Images:**
- Landing: Large, inspiring travel destination photo (2400x1400px minimum)
- Consider: Santorini sunset, Iceland landscapes, Tokyo streets, Safari scenes
- Treatment: Subtle overlay gradient for text readability

**Destination Cards:**
- Medium format (800x600px)
- High-quality photography showcasing key attractions
- Consistent aspect ratio across all cards (4:3)

**Hotel/Activity Thumbnails:**
- Small format (400x300px)
- Real photos from APIs, fallback to placeholder with icon

**Icons:**
- Use Heroicons for UI actions and navigation
- Custom travel-themed icons for activity types (use Font Awesome travel category)
- Transport mode icons: plane, train, bus, car (line style, primary color)

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (stack all columns, full-width cards)
- Tablet: 768px - 1024px (2-column grids, side-by-side where appropriate)
- Desktop: > 1024px (full multi-column layouts, split views)

**Mobile Optimizations:**
- Bottom navigation bar for main actions
- Swipeable cards for browsing results
- Collapsible map (toggle view)
- Simplified timeline (single column, compact cards)

---

## Accessibility & Polish

- Maintain WCAG AA contrast ratios (4.5:1 for text)
- Focus states: 2px ring in primary color with offset
- Keyboard navigation for all interactive elements
- Screen reader labels for icon-only buttons
- Loading states for all async actions
- Error states with helpful messaging and retry options
- Dark mode toggle in user menu (persisted to preferences)