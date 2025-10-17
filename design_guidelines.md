# Design Guidelines: Escort Directory Platform

## Design Approach
**Reference-Based Approach** - Drawing inspiration from premium directory platforms like Airbnb (card layouts), Tinder/Bumble (profile presentations), and Booking.com (filtering systems). This project demands visual richness and emotional engagement through profile presentation while maintaining professional credibility.

**Key Design Principles:**
- Trust and professionalism through clean, modern aesthetics
- Visual hierarchy emphasizing profile photography
- Clear distinction between public and exclusive content
- Seamless verification flow integration

---

## Core Design Elements

### A. Color Palette

**Dark Mode Primary:**
- Background: 220 15% 8% (deep charcoal)
- Surface: 220 15% 12% (elevated cards)
- Surface Elevated: 220 15% 16% (modals, dropdowns)
- Primary Brand: 340 75% 55% (sophisticated rose/pink)
- Primary Hover: 340 75% 48%
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 65%

**Light Mode Primary:**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary Brand: 340 65% 45%
- Text Primary: 220 15% 15%
- Text Secondary: 220 10% 45%

**Accent & Status Colors:**
- Success/Verified: 142 70% 45% (emerald green for verified badges)
- Available Now: 142 65% 50% (bright green indicator)
- Exclusive Gold: 45 95% 55% (premium tier accent)
- Error/Warning: 0 70% 55%

### B. Typography

**Font Families:**
- Primary: 'Inter' (body text, UI elements) - via Google Fonts
- Display: 'Playfair Display' (section headings, hero) - via Google Fonts

**Scale & Weights:**
- Hero Display: text-5xl to text-7xl, font-bold (Playfair Display)
- Section Headings: text-3xl to text-4xl, font-semibold (Inter)
- Card Titles: text-lg to text-xl, font-semibold
- Body Text: text-base, font-normal
- Captions/Meta: text-sm, font-medium
- Buttons: text-sm to text-base, font-semibold

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Consistent spacing: gap-4, gap-6, gap-8 for grids
- Section padding: py-12 md:py-20 lg:py-24
- Card padding: p-4 to p-6
- Container max-width: max-w-7xl

**Grid Systems:**
- Profile Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Filter Sidebar: Fixed width 280px on desktop, full-width drawer on mobile
- Featured Profiles: grid-cols-1 md:grid-cols-2 (larger cards)
- Review Feed: grid-cols-1 md:grid-cols-2
- Leaderboard: Single column with ranking cards

### D. Component Library

**Profile Cards:**
- Aspect ratio 3:4 portrait images
- Overlay gradient (bottom) for text readability
- Availability badge (top-right corner with green dot)
- Exclusive badge (gold star icon, top-left)
- Hover effect: subtle scale (scale-105) and shadow increase
- Card content: Name, location, tagline, verification icon

**Filter System:**
- Sticky sidebar on desktop (top-20)
- Slide-out drawer on mobile
- Search bar with location autocomplete
- Checkbox groups for categories
- Availability toggle buttons
- Price range slider
- "Exclusive Only" toggle switch

**Navigation:**
- Fixed header with blur backdrop
- Logo left, auth buttons right
- "Browse Public" / "Exclusive Access" tab switcher
- Mobile: Hamburger menu

**Verification Flow:**
- Modal-based document upload
- Progress stepper (3 steps: Upload → Review → Approved)
- Drag-and-drop file area
- Status dashboard showing pending/approved state

**Review Cards:**
- User avatar (verified badge overlay)
- 5-star rating display
- Date and location metadata
- Expandable review text
- Helpful/Report actions

**Leaderboard:**
- Top 10 numbered rankings
- Profile thumbnail, name, location
- Stats: Total reviews, average rating
- Medal icons for top 3 (gold, silver, bronze)

**Buttons & CTAs:**
- Primary: Solid brand color, rounded-lg
- Secondary: Outline variant with border
- On images: Blurred background (backdrop-blur-md bg-white/10)
- Icon buttons for filters, favorites

### E. Images

**Hero Section:**
- Full-width hero banner (80vh on desktop, 60vh mobile)
- Multiple profile images in artistic collage or carousel
- Gradient overlay for text contrast
- CTA: "Explore Verified Profiles" button

**Profile Cards:**
- High-quality portrait photos (minimum 800x1000px)
- Consistent aspect ratio across all cards
- Lazy loading for performance

**Verification Badges:**
- Use SVG icons from Heroicons (check-badge, shield-check)
- Gold color for exclusive, green for verified

**Exclusive Section Gate:**
- Lock icon illustration when not verified
- Blurred preview of exclusive profiles behind gate
- "Verify Account" prominent CTA

**Image Placement:**
- Hero: Large collage or featured profile carousel
- Profile catalog: Grid of portrait cards
- Leaderboard: Small circular thumbnails
- Reviews: User avatars (48x48px)
- Verification flow: Document upload preview

---

## Page-Specific Layouts

**Homepage:**
- Hero with search/location selector
- Featured "Available Now" profiles (2x2 grid)
- City/Region quick links (4 columns)
- Trust indicators (verified count, user testimonials)
- CTA to exclusive section

**Catalog Page:**
- Left sidebar filters (desktop) / Top drawer (mobile)
- Main grid area with infinite scroll
- Top toolbar: Sort dropdown, view toggle (grid/list)
- Applied filters chips with clear-all option

**Exclusive Section:**
- Gated entry if not verified
- Verification status banner at top
- Premium profile cards with additional details
- Enhanced filtering options
- Review integration in cards

**Profile Detail:**
- Full-screen photo gallery (carousel with thumbnails)
- Two-column layout: Photos left, info right
- About section, services, availability calendar
- Reviews section (verified users only)
- Contact/Booking CTA (verified gate)

**Verification Dashboard:**
- Upload card with drag-drop zone
- Status tracker showing progress
- Approved users: Digital badge display
- Pending: Estimated review time
- Document guidelines and examples