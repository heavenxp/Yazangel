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
- **Filtering**: Advanced filtering system with cascading location filters (Country → State → City), physical attributes, and lifestyle preferences. Basic filter chips for Trending, Verified, and Online status.
- **Feedback**: Star rating display on profile cards and detail pages, toast notifications for user actions (e.g., favoriting).
- **Mobile Responsiveness**: Adaptive grid layouts (2 columns mobile, 3-4 desktop), compact headers, and horizontally scrolling elements where appropriate.

### Technical Implementations
- **User Authentication**: Replit Auth (OIDC) for secure login.
- **Data Management**: Favorites system allowing users to save profiles, displayed on a dedicated page.
- **Content Management**: Blurred review previews with a subscribe gate, and a verification system for profiles.
- **Contact Information**: Integrated display of phone numbers and social media links on profile pages.
- **Content Organization**: Profile sections (About, Rate, Availability, Policy) are collapsible and organized under the photo gallery for improved content flow.
- **Membership Tier System**: 6-tier gamified membership system (New, Bronze, Silver, Gold, Platinum, Diamond) based on spending and account tenure. Each tier unlocks progressive benefits and is displayed with custom gradient badges across the platform.

### Feature Specifications
- **Global Coverage**: Profiles across 137 cities in 32 countries with tiered location filtering.
- **Instagram-Style Feed**: Logged-in users land on an Instagram-style feed with stories and post cards, complete with like, comment, and bookmark buttons.
- **Profile Cards**: Redesigned to be compact and professional, displaying name, location, badges, and message counts.
- **Verified Indicators**: Circular purple checkmark icons for verified profiles.
- **Escort Tags**: Standardized escort-specific terminology for tags (e.g., GFE, PSE, SB).
- **Membership Tiers**: 
  - New Member ($0 spent, 0+ days) - Basic access
  - Bronze Member ($50 spent, 7+ days) - Priority support, 5 unlocks/month
  - Silver Member ($250 spent, 30+ days) - 15 unlocks/month, verified badge, advanced filters
  - Gold Member ($500 spent, 90+ days) - Unlimited unlocks, featured in search
  - Platinum Member ($1000 spent, 180+ days) - VIP 24/7 support, early access, concierge
  - Diamond Member ($2500 spent, 365+ days) - Personal manager, exclusive events, lifetime VIP
- **Wallet & Progression**: Comprehensive wallet page showing current tier, spending/time progress to next level, requirements checklist, and full tier catalog with benefits.

### System Design Choices
- **Frontend**: React, Wouter for routing, TanStack Query for data fetching, Tailwind CSS and shadcn/ui for styling.
- **Backend**: Express.js with TypeScript for API endpoints.
- **Database**: PostgreSQL via Drizzle ORM for schema management and data persistence.

## External Dependencies
- **Database**: Neon (for PostgreSQL)
- **Authentication**: Replit Auth (OIDC)
- **Image Carousel**: Embla Carousel (for the picture carousel)