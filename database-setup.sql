-- HVAC Contractor Websites - Supabase Database Setup
-- Run this SQL in your Supabase SQL Editor to create the required table

CREATE TABLE IF NOT EXISTS businesses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  company_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  logo_url TEXT,
  hero_image_url TEXT,
  primary_color TEXT DEFAULT '#ef4444',
  secondary_color TEXT DEFAULT '#1e40af',
  accent_color TEXT DEFAULT '#f59e0b',
  place_id TEXT,
  lat NUMERIC,
  long NUMERIC,
  status TEXT DEFAULT 'preview' CHECK (status IN ('preview', 'paid')),
  custom_domain TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS idx_businesses_slug ON businesses(slug);

-- Create index on status
CREATE INDEX IF NOT EXISTS idx_businesses_status ON businesses(status);

-- Sample data for testing
INSERT INTO businesses (
  slug, 
  company_name, 
  phone, 
  address, 
  city, 
  state, 
  postal_code,
  primary_color,
  secondary_color,
  accent_color,
  status
) VALUES (
  'riley-heating-air',
  'Riley Heating & Air',
  '(555) 123-4567',
  '123 Main Street',
  'Austin',
  'TX',
  '78701',
  '#DC2626',
  '#1E40AF',
  '#F59E0B',
  'preview'
) ON CONFLICT (slug) DO NOTHING;

-- Optional: Add more sample contractors
INSERT INTO businesses (
  slug, 
  company_name, 
  phone, 
  address, 
  city, 
  state, 
  postal_code,
  hero_image_url,
  primary_color,
  secondary_color,
  accent_color,
  status
) VALUES (
  'comfort-zone-hvac',
  'Comfort Zone HVAC',
  '(555) 234-5678',
  '456 Oak Avenue',
  'Dallas',
  'TX',
  '75201',
  'https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=2069',
  '#0EA5E9',
  '#334155',
  '#F97316',
  'paid'
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO businesses (
  slug, 
  company_name, 
  phone, 
  address, 
  city, 
  state, 
  postal_code,
  primary_color,
  secondary_color,
  accent_color,
  lat,
  long,
  status
) VALUES (
  'cool-breeze-ac',
  'Cool Breeze AC & Heating',
  '(555) 345-6789',
  '789 Elm Street',
  'Houston',
  'TX',
  '77002',
  '#10B981',
  '#1F2937',
  '#FBBF24',
  29.7604,
  -95.3698,
  'preview'
) ON CONFLICT (slug) DO NOTHING;
