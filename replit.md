# Yachting - Premium Companion Directory Platform

## Project Overview
Modern Instagram-style escort directory website with dark theme, story-style navigation, and premium features. Built with React, Express, PostgreSQL, and Replit Auth.

## Recent Changes (October 19, 2025)

**Instagram-Style Feed Experience After Login** 📱✨
- **Auto-redirect to Feed**: Logged-in users automatically land on /feed instead of homepage
- **Instagram-Style Feed Layout**:
  - Stories section at top with gradient-bordered circles (purple-pink-yellow)
  - Centered feed with 630px max-width (Instagram standard)
  - Instagram-style post cards with header, image, and actions
  - Like, comment, bookmark buttons on each post
  - Mobile: borderless cards, full width
  - Desktop: cards with borders and rounded corners
- **Bottom Navigation Bar** (Mobile Only):
  - Fixed to bottom with 5 icons: Home, Search, Create, Favorites, Profile
  - Active state highlighted in primary color
  - Hidden on desktop (md:hidden)
- **New Route Structure**:
  - `/` - HomePage (redirects logged-in users to /feed, shows browse for guests)
  - `/feed` - Instagram-style feed (regular users only)
  - `/browse` - Public profile directory
- **User Experience**:
  - Stories show followed escorts with online status
  - Empty states guide users to explore profiles
  - Smooth navigation between feed, browse, favorites, and settings

**User Type Differentiation & Blur Lock System** 🔐
**Comprehensive Global Coverage - 137 Profiles Across 32 Countries** 🌍
- **Complete international coverage** with profiles in 137 major cities worldwide
- **Top Countries by Coverage:**
  - United States: 10 cities (NYC, LA, Miami, Las Vegas, Chicago, Houston, Dallas, Atlanta, SF, DC)
  - United Kingdom: 6 cities (London, Manchester, Birmingham, Liverpool, Leeds, Glasgow)
  - Germany: 6 cities (Berlin, Munich, Frankfurt, Hamburg, Cologne, Düsseldorf)
  - France: 6 cities (Paris, Lyon, Marseille, Nice, Toulouse, Bordeaux)
  - Spain: 6 cities (Barcelona, Madrid, Valencia, Seville, Ibiza, Malaga)
  - Italy: 6 cities (Rome, Milan, Florence, Naples, Venice, Turin)
  - Plus 26 more countries: Canada, Netherlands, Switzerland, Austria, Czech Republic, Poland, Hungary, Ukraine, Romania, Australia, New Zealand, UAE, Qatar, Bahrain, Japan, South Korea, Singapore, Thailand, Hong Kong, Brazil, Mexico, Colombia, Argentina, Dominican Republic, South Africa, Morocco
- **Cascading Location Filters**: Country selection filters available states, state selection filters cities
- **Purple Gradient Filter Button**: Vibrant purple-pink gradient matching brand aesthetic
- **Working Attribute Filters**: All profile attributes properly filter (bodyType, ethnicity, hairColor, eyeColor, piercings, tattoos, smokes, drinks, education)
- **Apply Filters Button**: Purple gradient button closes filter panel and applies selections
- **Active Filter Count Badge**: Shows number of active filters on filter button

**Picture Carousel & Transparent Tip Button** 🎠
- Replaced grid gallery with single-image carousel using embla-carousel
- Shows one picture at a time with swipe/scroll navigation
- Left/right arrow buttons for navigation
- Dot indicators at bottom for quick image jumping
- Image counter in top-right (e.g., "1 / 5")
- Touch-enabled swipe gestures on mobile
- Carousel controls visible to all users (photos blurred until verified)
- **Image Layout Filter:** Dropdown menu next to Album/Reviews tabs
- Filter icon button (LayoutGrid) opens dropdown with two options
- "Single View": One-by-one carousel with arrows/dots navigation
- "Grid View": 2-column grid showing all images at once
- Active option indicated with checkmark
- Tip button redesigned with see-through/transparent outline style
- Tip button: transparent background with purple border, subtle hover effect

**Contact Information Display** 📞
- Added phone numbers to all 8 sample profiles
- Added social media links (Instagram, Twitter, OnlyFans) to profiles
- Contact section displays below collapsible sections in Pictures tab
- Phone call and SMS buttons with circular purple icons
- Social media icons link to external profiles

**Availability & Policy Sections Completed** ✅
- Added `availabilitySchedule` and `policy` fields to all 8 sample profiles
- Both sections display in collapsible format below photo gallery
- Sections only render if profile has corresponding data
- Schedule and policy text preserve newline formatting
- Default collapsed state with expand-on-click interaction
- Located in Pictures/Album tab after About and Rate sections
- E2E tested and verified working correctly

**Rating Display & Escort Tag Terminology** ⭐
- Replaced message/mail icon with star rating on profile cards
- Star icon appears to the right of tag badges
- Yellow filled star with rating number (e.g., "4.8")
- Updated all tags to use escort-specific abbreviations:
  - GFE (Girlfriend Experience)
  - PSE (Porn Star Experience)
  - SB (Sugar Baby)
  - APR (Appearance)
  - VIP (Very Important Person)
  - Travel (kept as-is)
- Reseeded database with new tag terminology

**Filter Chips Rescaled** 📏
- Made filter chips more compact to prevent horizontal scrolling
- Reduced height to 28px (h-7), text to 12px (text-xs)
- Smaller icons (12px) and tighter gaps (gap-1.5)
- All chips (Trending, Verified, Online) fit on screen without scrolling

**Profile Card Text Refinement** ✨
- Redesigned card text to be smaller, cleaner, and more professional
- Name: text-sm (14px) with medium weight and tight leading
- Location & badges: text-xs (12px) for compact appearance
- Reduced padding and spacing throughout for tighter layout
- Badges now use subtle rounded corners (rounded-sm)
- Added leading-none to all text for minimal line height
- Overall cleaner, Instagram-style aesthetic

**Location Filters Moved to Advanced Filters** 🗺️
- Removed city selector from basic filter chips
- Added dedicated "Location" section in Advanced Filters panel
- Three-tier location filtering: Country → State → City
- Added `country` field to profiles database schema
- Clean filter chip layout: Trending, Verified, Online only
- All location filtering now consolidated in Advanced Filters

**Complete Favorites System** ⭐
- Heart/favorite button on profile detail pages (bottom-right FAB)
- "Favorites" menu item in user dropdown navigation
- Dedicated `/favorites` page showing all saved profiles in Instagram grid
- Backend: Full Profile objects returned from `/api/favorites` endpoint
- Toast notifications for add/remove actions
- Empty state with "Browse Profiles" CTA when no favorites
- Visual feedback: Purple filled heart when favorited
- Requires login to use (redirects to Replit Auth)

**Verified Profile Indicators** ✓
- Replaced text badges with small circular purple checkmark icons (Instagram-style)
- Shows in top-left corner of profile cards with shadow for visibility
- Shows next to tags on profile detail page
- **Bug Fixed:** Removed filter that was hiding ALL verified profiles from homepage
- 8+ verified profiles now visible on homepage

**Messages Count Display** 📧
- Replaced "views" with "messages" count
- Mail icon instead of Eye icon
- Shows on both profile cards and detail pages
- Formatted numbers (e.g., "2.5k" for 1000+)

**Profile Sections Reorganization**
- Moved About/Rate/Availability/Policy sections under photo gallery
- Now appears in Pictures tab (user preference after testing)
- Better content flow and mobile UX

**Previous Changes (October 18, 2025)**
- Complete redesign to "Yachting" brand with Instagram-shop aesthetic
- Dark theme default with light mode toggle
- Story-style circular icons for Featured/Exclusive
- Instagram-style profile cards with overlay info
- Pictures/Reviews tabs system
- Blurred review previews with subscribe mechanism
- Vibrant purple-pink-gold gradients
- Full mobile-responsive design
- Lightbox gallery viewer with navigation
- Share functionality
- Advanced filtering system with age, body type, ethnicity, etc.

## Design Philosophy
**Instagram-Shop Aesthetic**
- Clean, minimal interface focused on visual content
- Story-style circular icons with gradient borders
- Tab-based navigation (Pictures/Reviews)
- Dark theme primary with smooth light mode transition
- Mobile-first responsive grid layouts
- Premium blur effects and subscribe mechanics

## Tech Stack
- **Frontend**: React, Wouter, TanStack Query, Tailwind CSS, shadcn/ui
- **Backend**: Express, TypeScript
- **Database**: PostgreSQL (Neon) via Drizzle ORM
- **Auth**: Replit Auth (OIDC)
- **Styling**: Tailwind CSS with custom yacht blue brand colors

## Project Structure
```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── YachtingHeader.tsx       # Logo, search, theme toggle, login
│   │   │   ├── StoryIcons.tsx           # Featured/Exclusive story circles
│   │   │   ├── InstagramProfileCard.tsx # Square profile cards with overlays
│   │   │   ├── FilterChips.tsx          # City/Verified/Online filters
│   │   │   ├── BlurredReviewCard.tsx    # Subscribe-to-view review previews
│   │   │   └── ui/                      # shadcn components
│   │   ├── pages/
│   │   │   ├── YachtingHome.tsx         # Main home with tabs & grid
│   │   │   ├── ProfileDetail.tsx        # Individual profile pages
│   │   │   ├── Exclusive.tsx            # Verified-only section
│   │   │   ├── Verify.tsx               # Verification upload
│   │   │   ├── Admin.tsx                # Admin approval dashboard
│   │   │   └── Reviews.tsx              # Reviews management
│   │   └── App.tsx                      # Router setup
├── server/
│   ├── routes.ts         # API endpoints
│   ├── storage.ts        # Database operations
│   ├── replitAuth.ts     # Authentication middleware
│   └── db.ts             # Drizzle config
├── shared/
│   └── schema.ts         # Shared types & Drizzle schemas
└── design_guidelines.md  # Instagram-style design system
```

## Key Features

### Public Features (No Auth Required)
✅ Browse all public profiles in Instagram grid layout
✅ Story-style Featured/Exclusive navigation
✅ Filter by City, Verified status, Online status
✅ View profile cards with name, age, city, online status, tags
✅ Pictures/Reviews tabs
✅ Blurred review previews (subscribe gate)
✅ Dark/light theme toggle
✅ Mobile-responsive design
✅ Profile detail pages with galleries

### Verified User Features
✅ Login via Replit Auth
✅ Access Exclusive section
✅ View full reviews (unblurred)
✅ Post reviews with ratings
✅ Submit verification requests

### Admin Features
✅ Approve/reject verification requests
✅ View all pending verifications
✅ Manage user verification status

## Database Schema

### Users
- id, email, firstName, lastName
- isVerified, isAdmin
- profileImageUrl

### Profiles
- id, name, **age**, tagline, description
- location, **country**, **state**, **city**
- imageUrl, galleryImages[]
- availability, **isOnline**, isExclusive, **isFeatured**
- **tags[]** (e.g., "GFE", "Dinner", "Travel")
- category, contactInfo
- rating, reviewCount

### Reviews
- id, profileId, userId
- rating (1-5 stars), comment
- createdAt

### Verification Requests
- id, userId, documentUrl
- status (pending/approved/rejected)
- adminNotes

## API Endpoints

### Public Routes
- `GET /api/profiles` - All profiles
- `GET /api/all-reviews` - All reviews (for blurred preview)
- `GET /api/profiles/:id` - Single profile
- `GET /api/profiles/:id/reviews` - Profile reviews

### Protected Routes (Auth Required)
- `GET /api/auth/user` - Current user
- `GET /api/my-reviews` - User's reviews
- `POST /api/profiles/:id/reviews` - Create review (verified only)
- `GET /api/verification/status` - User's verification status
- `POST /api/verification/submit` - Submit verification

### Admin Routes
- `GET /api/admin/verification-requests` - All pending verifications
- `PUT /api/admin/verification-requests/:id` - Approve/reject

## Running the Project
```bash
npm run dev  # Starts Express + Vite dev server on port 5000
```

## Development Workflow
1. Schema changes go in `shared/schema.ts`
2. Run `npm run db:push` to sync database
3. Backend logic in `server/routes.ts` and `server/storage.ts`
4. Frontend components in `client/src/components/`
5. Pages in `client/src/pages/`

## Color Palette
- **Primary Brand**: Vibrant Purple (hsl(280 85% 60%))
- **Premium Pink**: Hot Pink (hsl(340 75% 55%))
- **Premium Gold**: Golden Yellow (hsl(45 100% 55%))
- **Gradient**: Purple → Pink → Gold (Instagram-style)
- **Background Dark**: hsl(0 0% 10%)
- **Surface Dark**: hsl(0 0% 14%)
- **Online Status**: Green (hsl(142 70% 50%))
- **Offline Status**: Gray (hsl(0 0% 40%))

## Instagram-Style Components

### Story Icons
Circular icons with gradient borders for Featured and Exclusive sections. Click to navigate/filter.

### Profile Cards
- Square aspect ratio
- Image with dark gradient overlay
- Name, age, city overlay at bottom
- Online status dot (top-right)
- Tags as pills (GFE, Dinner, etc.)
- Hover scale effect

### Filter Chips
- Basic filters: Trending, Verified, Online (pill-shaped buttons)
- Active state highlighted
- Active filter count badge

### Advanced Filters
- Sheet/drawer that slides from right
- Location section: Country, State, City selectors
- Physical attributes: Age range, body type, ethnicity, hair/eye color
- Lifestyle: Piercings, tattoos, smoking, drinking, education
- Clear all filters option

### Tabs System
Pictures tab shows grid, Reviews tab shows blurred previews with subscribe banner.

### Floating Action Button
Bottom-right circular button for quick actions (Add Review).

## Mobile Responsiveness
- **Grid**: 2 columns mobile → 3-4 desktop
- **Search**: Icon toggle mobile → Full bar desktop
- **Stories**: Horizontal scroll
- **Filters**: Horizontal scroll chips
- **Header**: Compact icons mobile → Full controls desktop

## User Preferences
- Default theme: Dark mode
- Clean, minimal Instagram-inspired interface
- Mobile-first design approach
- No unnecessary features - focus on core directory functionality
