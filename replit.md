# Elite Companions - Premium Escort Directory Platform

## Overview
A sophisticated escort directory platform with public browsing, exclusive verified-user sections, document verification system, user reviews, and location-based leaderboards. Built with React, Express, PostgreSQL, and Replit Auth.

## Features

### Core Functionality
- **Public Directory**: Browse verified profiles with advanced filtering by location, availability, and category
- **Exclusive Access**: Premium profiles accessible only to verified users
- **User Verification**: Document upload and admin approval system
- **Reviews & Ratings**: Verified users can post reviews and rate profiles
- **Leaderboard**: Location-based rankings showing top-rated profiles
- **Advanced Filtering**: Search by name, location, availability status, and category

### User Roles
- **Public Users**: Can browse public profiles
- **Verified Users**: Can access exclusive profiles, post reviews, and see enhanced details
- **Administrators**: Can approve/reject verification requests

## Tech Stack

### Frontend
- React with TypeScript
- Wouter for routing
- TanStack Query for data fetching
- Shadcn UI components
- Tailwind CSS for styling
- Inter & Playfair Display fonts

### Backend
- Express.js
- PostgreSQL with Drizzle ORM
- Replit Auth (OpenID Connect)
- Session management with connect-pg-simple

### Database Schema
- `users` - User accounts with verification status
- `sessions` - Session storage for Replit Auth
- `profiles` - Escort profiles with images, location, and availability
- `reviews` - User reviews with ratings
- `verification_requests` - Document verification workflow

## Project Structure

```
/client
  /src
    /components     - Reusable UI components
    /pages         - Page components (Landing, Home, Exclusive, etc.)
    /hooks         - Custom React hooks (useAuth)
    /lib           - Utilities (queryClient, authUtils)
/server
  - routes.ts      - API endpoints
  - storage.ts     - Database operations
  - db.ts          - Drizzle database connection
  - replitAuth.ts  - Replit Auth setup
/shared
  - schema.ts      - Database schema & types
```

## Design System

### Colors
- Primary: Rose/Pink (340 65% 45% light / 340 75% 55% dark)
- Verified: Green (142 70% 45%)
- Exclusive: Gold (45 95% 55%)
- Available: Bright Green (142 65% 50%)

### Typography
- Display: Playfair Display (headings)
- Body: Inter (UI & content)

### Components
- Profile cards with 3:4 aspect ratio images
- Filter sidebar (sticky on desktop, drawer on mobile)
- Verification gate for exclusive content
- Review cards with user avatars
- Leaderboard with medal icons for top 3

## User Flows

### Browse Profiles
1. Visit homepage (public or authenticated)
2. Use filters to search by location, availability
3. Click profile to view details
4. View gallery, ratings, and reviews

### Get Verified
1. Sign in with Replit Auth
2. Navigate to verification page
3. Upload government-issued ID
4. Wait for admin approval (24-48 hours)
5. Access exclusive profiles once approved

### Post Review (Verified Users Only)
1. View a profile
2. Click "Write a Review"
3. Select rating (1-5 stars)
4. Write review comment (min 10 characters)
5. Submit review

### Admin Approval
1. Admin navigates to admin dashboard
2. View pending verification requests
3. Review uploaded documents
4. Approve or reject with reason
5. User receives updated status

## API Endpoints

### Authentication
- `GET /api/login` - Initiate Replit Auth login
- `GET /api/logout` - Log out user
- `GET /api/auth/user` - Get current user (protected)

### Profiles
- `GET /api/profiles` - List all profiles
- `GET /api/profiles/:id` - Get profile details
- `GET /api/profiles/:id/reviews` - Get profile reviews
- `POST /api/profiles/:id/reviews` - Post review (verified users only)

### Verification
- `GET /api/verification/status` - Get user verification status
- `POST /api/verification/submit` - Submit verification request

### Admin
- `GET /api/admin/verification-requests` - List all verification requests (admin only)
- `POST /api/admin/verification-requests/:id/approve` - Approve request (admin only)
- `POST /api/admin/verification-requests/:id/reject` - Reject request (admin only)

### User
- `GET /api/my-reviews` - Get user's own reviews

## Recent Changes
- Initial setup with complete database schema
- Implemented Replit Auth integration
- Built all frontend components with exceptional visual quality
- Created responsive design following design guidelines
- Implemented filter system with location and availability
- Added verification workflow with document upload
- Created admin dashboard for approvals
- Built review system for verified users
- Implemented location-based leaderboard

## Architecture Decisions
- Using PostgreSQL for data persistence (required for Replit Auth)
- Replit Auth for secure authentication
- Shadcn UI for consistent, accessible components
- TanStack Query for efficient data fetching and caching
- Horizontal layout with filters instead of vertical tabs for better UX
