# Yachting - Premium Companion Directory Platform

## Overview
Yachting is an Instagram-style escort directory website designed with a dark theme, story-style navigation, and premium features. The platform aims to provide a modern, visually-driven experience for browsing companion profiles globally. Key capabilities include a comprehensive international profile directory, advanced filtering, secure user authentication, and a focus on visual presentation similar to social media platforms. The project's ambition is to become a leading global directory in its niche, offering an intuitive and feature-rich experience for both users and service providers.

## User Preferences
- Default theme: Dark mode
- Clean, minimal Instagram-inspired interface
- Mobile-first design approach
- No unnecessary features - focus on core directory functionality

## System Architecture
The platform is built with a modern web stack, emphasizing a mobile-first, Instagram-shop aesthetic.

### UI/UX Decisions
- **Instagram-Shop Aesthetic**: Clean, minimal interface focused on visual content with story-style circular icons and gradient borders.
- **Theming**: Default dark theme with a smooth light mode transition option.
- **Navigation**: Tab-based navigation (Pictures/Reviews), story-style circular icons for Featured/Exclusive sections, and a mobile-only bottom navigation bar.
- **Profile Display**: Instagram-style profile cards with overlay information, square aspect ratio, and hover effects.
- **Image Display**: Single-image carousel with swipe gestures, navigation arrows, and dot indicators, alongside a grid view option.
- **Photo Viewing**: Two distinct photo experiences:
  - **Profile Gallery**: Clean, elegant Instagram/Fanvue-style viewer with profile header (name/username), full-screen image viewing, unlock overlay (profile pic + lock icon), and bottom CTA button for contact. No social features for clean viewing experience.
  - **Feed Posts**: Full social features with likes, comments, and fanvue-style sidebar (reserved for future feed implementation).
- **Filtering**: Advanced filtering system with cascading location filters (Country → State → City), physical attributes, and lifestyle preferences. Basic filter chips for Trending, Verified, and Online status.
- **Feedback**: Star rating display on profile cards and detail pages, toast notifications for user actions (e.g., favoriting).
- **Mobile Responsiveness**: Adaptive grid layouts (2 columns mobile, 3-4 desktop), compact headers, and horizontally scrolling elements where appropriate.

### Technical Implementations
- **User Authentication**: Local email/password authentication with passport-local and bcrypt. Users create accounts with a unique username, email, and password. Session-based authentication with secure password hashing.
- **Profile Images**: Removed hardcoded default profile images (random woman avatars). System now uses username initials as fallback via AvatarFallback component for consistent, clean UI.
- **Photo Infrastructure**: Complete database-backed photo system with profilePhotos table (migrated 319+ photos from legacy format). Backend supports likes (photoLikes table) and comments (photoComments table) via dedicated API routes, ready for future feed implementation.
- **Data Management**: Favorites system allowing users to save profiles, displayed on a dedicated page.
- **Content Management**: Blurred review previews with a subscribe gate, and a verification system for profiles.
- **Contact Information**: Integrated display of phone numbers and social media links on profile pages.
- **Content Organization**: Profile sections (About, Rate, Availability, Policy) are collapsible and organized under the photo gallery for improved content flow.
- **Membership Tier System**: 7-tier gamified membership system (New Member, Silver, Bronze, Gold, Platinum, Diamond, Exclusive) for regular users based on gift spending and account tenure. Each tier unlocks progressive benefits and is displayed with custom gradient badges across the platform. Only regular users get membership badges - creators have a "Creator" badge instead.
- **Profile Dashboard Tabs**: Conditional tab display based on user type:
  - **Creators** see 4 tabs: Album (photo gallery), Reviews (received reviews), Fans (users who favorited their profile), and Analytics (views, earnings, stats)
  - **Regular Users** see 3 tabs: Favorites (profiles they favorited), Posts (their posts), and Media (their media)
- **Interactive Stats**: Clickable stats (Favorites, Following, Followers) that open modals showing detailed user/profile lists
- **Profile Management**: Edit Profile button in the header for quick access to account settings
- **Streamlined UI**: Removed non-functional camera buttons for cleaner profile presentation

### Feature Specifications
- **Global Coverage**: Profiles across 137 cities in 32 countries with tiered location filtering.
- **Instagram-Style Feed**: Logged-in users land on an Instagram-style feed with stories and post cards, complete with like, comment, and bookmark buttons.
- **Profile Cards**: Redesigned to be compact and professional, displaying name, location, badges, and message counts.
- **Verified Indicators**: Circular purple checkmark icons for verified profiles.
- **Escort Tags**: Standardized escort-specific terminology for tags (e.g., GFE, PSE, SB).
- **Membership Tiers** (7 levels for regular users based on gift spending and account age):
  - New Member ($0 spent, 0+ days) - Basic access, browse profiles, send gifts
  - Silver ($50 spent, 7+ days) - Priority support, special badge, exclusive gifts
  - Bronze ($150 spent, 14+ days) - Priority in feeds, custom themes, advanced filters
  - Gold ($500 spent, 30+ days) - VIP badge, exclusive access, premium animations
  - Platinum ($1000 spent, 90+ days) - VIP support 24/7, feature access, gift discounts
  - Diamond ($2500 spent, 180+ days) - Personal manager, exclusive events, custom gifts
  - Exclusive ($5000 spent, 365+ days) - Lifetime VIP, networking events, platform perks
- **Gifting System**: Twitch-style gifting where users buy virtual gifts (Rose $1, Champagne $5, Diamond $25, Yacht $100) to send to creators. Users unlock membership tiers based on total spent on gifts.
- **Wallet & Progression**: Comprehensive wallet page showing current tier, spending/time progress to next level, requirements checklist with two criteria (spending on gifts, account age), and full tier catalog with benefits.
- **Social Features**: Full social platform capabilities including:
  - Post creation with optional service offerings (pricing, availability, duration)
  - Comments system for post replies and inquiries
  - Direct messaging between users and creators
  - Like functionality for posts
  - Instagram-style feed with integrated social features
- **Admin & Moderation System**:
  - ✅ Moderation Queue: AI-flagged content review system (/admin/moderation)
  - ✅ Content Moderation: OpenAI-powered automatic flagging (server/moderation.ts)
  - ✅ User Management: Suspend, verify, and manage users (/admin/users)
  - ✅ Profile Approval: Review and approve creator applications (/admin/creator-applications)
  - ✅ Dashboard Statistics: Platform overview with stats (/admin)
  - ✅ Moderation Settings UI: Configure AI thresholds and auto-actions (/admin/settings)
  - ✅ Automatic Content Scanning: Posts, profiles, and bios auto-scanned when created/updated
  - ✅ Admin Action Logging: Full accountability via admin_actions table
  - ✅ Security: All admin routes protected with isAuthenticated + isAdmin middleware
  - ✅ Production Ready: Gracefully handles missing OpenAI API key, won't crash on flagged content

### System Design Choices
- **Frontend**: React, Wouter for routing, TanStack Query for data fetching, Tailwind CSS and shadcn/ui for styling.
- **Backend**: Express.js with TypeScript for API endpoints.
- **Database**: PostgreSQL via Drizzle ORM for schema management and data persistence.

## External Dependencies
- **Database**: Neon (for PostgreSQL)
- **Authentication**: Passport.js with local strategy (email/password) and bcrypt for password hashing
- **Image Carousel**: Embla Carousel (for the picture carousel)
- **Integrations**:
  - ✅ Stripe: Payment processing (blueprint added - requires STRIPE_SECRET_KEY, VITE_STRIPE_PUBLIC_KEY)
  - ⚠️ Twilio: SMS verification and notifications (needs manual setup with TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER)
  - ✅ Resend: Transactional emails (connection established)
  - ✅ OpenAI: Content moderation API (blueprint added - requires OPENAI_API_KEY)