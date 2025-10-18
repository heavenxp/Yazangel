# Design Guidelines: Yachting - Instagram-Style Escort Platform

## Design Approach
**Instagram-Shop Aesthetic** - Modern social media inspired interface with story-style navigation, clean card layouts, and premium dark theme. Think Instagram meets luxury e-commerce with a sophisticated companion directory.

**Key Design Principles:**
- Clean, minimal interface with focus on visual content
- Story-style circular icons for featured content
- Tab-based navigation for Pictures/Reviews
- Dark theme as primary with light mode option
- Mobile-first responsive design
- Premium blur effects and subscribe-to-view mechanics

---

## Core Design Elements

### A. Color Palette

**Dark Mode Primary (Default):**
- Background: 0 0% 10% (rich dark gray)
- Surface: 0 0% 14% (elevated dark)
- Surface Elevated: 0 0% 18% (cards, modals)
- Primary Brand: 280 85% 60% (vibrant purple)
- Primary Hover: 280 85% 55%
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 70%
- Text Tertiary: 0 0% 50%

**Light Mode:**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary Brand: 280 85% 60% (vibrant purple)
- Text Primary: 0 0% 10%
- Text Secondary: 0 0% 40%

**Status & Accent Colors:**
- Online Status: 142 70% 50% (bright green)
- Offline Status: 0 0% 40% (gray)
- Verified Badge: 280 85% 60% (purple checkmark)
- Premium Pink: 340 75% 55% (hot pink)
- Premium Gold: 45 100% 55% (golden yellow)
- Gradient: Purple → Pink → Gold (Instagram-style)
- Blur Overlay: 0 0% 0% / 60%

### B. Typography

**Font Families:**
- Primary: 'Inter' (clean, modern, Instagram-like)
- Display: 'Inter' (consistency across all text)

**Scale & Weights:**
- Logo: text-2xl, font-bold
- Story Labels: text-xs, font-medium
- Profile Names: text-lg, font-semibold
- Tags: text-xs, font-medium
- Tab Labels: text-sm, font-semibold
- Footer: text-xs

### C. Layout System

**Spacing:**
- Container padding: px-4 md:px-6
- Card padding: p-4
- Story icon spacing: gap-3
- Grid gaps: gap-4
- Section spacing: space-y-6

**Grid Systems:**
- Story Icons: Horizontal scroll, no wrap
- Profile Cards: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Filter Chips: Horizontal scroll on mobile
- Responsive breakpoints: Mobile-first

### D. Component Library

**Header:**
- Sticky top, backdrop blur
- Logo "Yachting" left side
- Search bar center (desktop) or icon (mobile)
- Login/Profile right side
- Height: h-14
- Border bottom: border-b

**Story Icons:**
- Circular images with gradient border
- Size: w-16 h-16 (mobile), w-20 h-20 (desktop)
- Active gradient: blue/purple
- Labels below: text-xs, truncate
- Horizontal scroll container

**Profile Cards:**
- Aspect ratio: Square for consistency
- Image fill with overlay for text
- Compact info: name, age, city
- Status dot: Absolute top-right
- Tags: Horizontal pills at bottom
- Hover: Subtle scale and shadow

**Tabs (Pictures/Reviews):**
- Sticky below stories
- Icons + text
- Active: border-b-2 border-primary
- Background: bg-background/95 backdrop-blur

**Filter Chips:**
- Pill-shaped buttons
- Outline style when inactive
- Filled primary when active
- Horizontal scroll on mobile
- Icons + text

**Review Cards (Blurred):**
- Backdrop blur filter
- "Subscribe to View" overlay
- Partial text visible through blur
- Premium badge icon
- CTA button

**Floating Action Button:**
- Fixed bottom-right
- Circular, primary color
- Shadow-lg
- Icon: Plus or Star
- z-50

**Footer:**
- Centered text
- Small, muted
- Fixed bottom or after content
- "18+ Only" disclaimer

### E. Instagram-Specific Elements

**Story Container:**
- Horizontal scroll with snap
- Gradient borders for featured
- First item: "Featured"
- Second item: "Exclusive" (lock icon if not verified)

**Profile Grid:**
- Instagram-style square cards
- Quick info overlay
- Online status dot (green/gray)
- Tags as pills (#GFE, #Dinner)

**Tab System:**
- 🖼 Pictures tab: Grid of profile cards
- ⭐ Reviews tab: List of blurred reviews

**Subscribe Banner:**
- Prominent over blurred content
- "Subscribe to view reviews"
- Premium features messaging
- CTA button

---

## Mobile Responsiveness

**Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

**Mobile Optimizations:**
- Header: Compact with icons
- Search: Icon toggle, full-width when open
- Stories: Horizontal scroll
- Cards: 2 columns
- Filters: Horizontal scroll chips
- Tabs: Full width, stacked icons
- FAB: Larger touch target

**Desktop Enhancements:**
- Header: Full search bar visible
- Stories: More visible at once
- Cards: 3-4 columns
- Filters: Inline, no scroll
- Hover states active
- Larger images

---

## Dark Theme Implementation

**Default: Dark Mode**
- Rich blacks and grays
- High contrast for readability
- Subtle elevation through brightness
- Vibrant accent colors pop

**Light Mode Toggle:**
- Accessible theme switcher
- Preserves user preference
- Smooth transitions
- All components adapt

**Blur Effects:**
- Glass morphism on overlays
- Backdrop filters for depth
- Semi-transparent surfaces
- Premium feel

---

## Interaction Patterns

**Micro-interactions:**
- Smooth hover scales
- Quick tap feedback
- Animated status dots
- Slide transitions for tabs

**Loading States:**
- Skeleton cards matching layout
- Shimmer effects
- Progressive image loading
- Smooth state transitions

**Empty States:**
- Centered messaging
- Clear call-to-action
- Friendly iconography
- Helpful instructions
