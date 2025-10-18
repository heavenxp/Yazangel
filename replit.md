# Yachting - Premium Companion Directory Platform

## Project Overview
Modern Instagram-style escort directory website with dark theme, story-style navigation, and premium features. Built with React, Express, PostgreSQL, and Replit Auth.

## Recent Changes (October 18, 2025)
**Complete Redesign to "Yachting" Brand**
- Transformed entire platform from "Elite Companions" to "Yachting" with Instagram-shop aesthetic
- Implemented dark theme as default with light mode toggle
- Created story-style circular icons for Featured/Exclusive sections
- Built Instagram-style profile cards with overlay info
- Added Pictures/Reviews tabs system
- Implemented blurred review previews with subscribe-to-view mechanism
- Added filter chips for City, Verified, Online status
- Updated color scheme to vibrant purple-pink-gold gradients (Instagram-style)
- Full mobile-responsive design

**Latest Profile Detail Enhancements**
- Combined About & Rate into single card with dual collapsible sections
- About section: 150-char preview with "Read More" expansion
- Rate section: Starting price with "See All Services" dropdown menu
- All profile tags now displayed (not limited to 3)
- Floating Action Buttons (FABs) in bottom-right corner:
  - Message FAB (primary cyan button)
  - Follow FAB (outline button)
- Full-featured lightbox modal for gallery:
  - Click any image to view fullscreen
  - Left/right navigation arrows
  - Image counter (e.g., "1 / 8")
  - Close button overlay
- Share functionality with copy-to-clipboard
- View count display with eye icon and formatted numbers
- Verification status badge (Verified ✓ / Unverified ✗)
- Image counters on gallery thumbnails (e.g., "1/2")

**Homepage Improvements**
- View counts on all profile cards (formatted as "2.5k" for 1000+)
- Enhanced empty state with search icon and helpful messages
- "Clear All Filters" button when no results found
- Smooth fade-in animations on profile grid
- Staggered animation delays for cards (50ms increments)
- Reduced tags per card to 1 to make room for view count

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
- location, city, state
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
Pill-shaped filter buttons for City, Verified, Online. Active state highlighted.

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
