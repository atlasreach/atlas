# HVAC Contractor Websites - Atlas Growth

## Project Overview
Production-ready Next.js 15 system that generates personalized, high-converting websites for HVAC contractors. Each contractor gets their own branded website loaded dynamically from a Supabase database.

## Core Features
- **Dual URL Support**: Works with both `/hvac/[slug]` and `[slug].atlasgrowth.ai` subdomain formats
- **Dynamic Theming**: CSS variables populated from contractor's brand colors (primary, secondary, accent)
- **SEO Controls**: Preview mode blocks Google indexing; paid mode enables full SEO
- **High-Converting Design**: Mobile-first, modern design with emergency CTAs, trust badges, reviews
- **Supabase Integration**: All content pulled from `businesses` table

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Supabase (PostgreSQL)
- React Hook Form
- Lucide Icons

## Project Structure
```
app/
  ├── globals.css          # Tailwind + CSS variables
  ├── layout.tsx           # Root layout
  ├── page.tsx             # Homepage
  ├── not-found.tsx        # 404 page
  └── hvac/[slug]/         # Dynamic contractor routes
      ├── layout.tsx       # Dynamic theming & metadata
      └── page.tsx         # Contractor homepage
components/
  ├── Header.tsx           # Navigation with logo & phone
  ├── Hero.tsx             # Hero with CTA & trust badges
  ├── Services.tsx         # HVAC services grid
  ├── ServiceAreas.tsx     # Service area map & list
  ├── Reviews.tsx          # Customer testimonials
  ├── Contact.tsx          # Quote request form
  ├── Footer.tsx           # Footer with company info
  └── FloatingCTA.tsx      # Mobile sticky phone button
lib/
  └── supabase.ts          # Supabase client & queries
types/
  └── database.ts          # Database types
middleware.ts              # Subdomain routing logic
```

## Environment Variables Required
```
SUPABASE_URL
SUPABASE_ANON_KEY
```

## Database Schema (Supabase)
Table: `businesses`

Required columns:
- `slug` (text, unique) - URL slug
- `company_name` (text)
- `phone` (text)
- `address`, `city`, `state`, `postal_code` (text)
- `logo_url` (text, nullable)
- `hero_image_url` (text, nullable)
- `primary_color`, `secondary_color`, `accent_color` (text, hex colors)
- `place_id` (text, nullable) - Google Place ID
- `lat`, `long` (numeric, nullable)
- `status` (text) - 'preview' or 'paid'
- `custom_domain` (text, nullable)

## How It Works
1. User visits `/hvac/riley-heating-air` or `riley-heating-air.atlasgrowth.ai`
2. Middleware extracts slug from subdomain (if applicable)
3. Supabase fetches business data by slug
4. CSS variables set from brand colors
5. All components render with business data
6. SEO controls applied based on status field

## Recent Changes
- Initial project setup (Nov 20, 2025)
- Complete HVAC website template built
- Middleware for subdomain routing implemented
- Dynamic theming system with CSS variables
- All core components created

## Next Steps
- Test with real Supabase data
- Add Google Maps API integration
- Implement Google Reviews via Place ID
- Add more pages (About, Services detail, Financing)
- Custom domain support for paid contractors
