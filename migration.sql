-- Add missing columns to businesses table for dynamic website customization

-- Add slug column (required for routing)
ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE;

-- Add company_name (alias for name)
ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS company_name TEXT;

-- Add custom branding colors
ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS primary_color TEXT DEFAULT '#1e40af';

ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS secondary_color TEXT DEFAULT '#1f2937';

ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS accent_color TEXT DEFAULT '#fbbf24';

-- Add hero image URL
ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS hero_image_url TEXT;

-- Add logo_url (alias for logo)
ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS logo_url TEXT;

-- Add status for preview/paid
ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'preview'
CHECK (status IN ('preview', 'paid'));

-- Add address field (combining full_address)
ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS address TEXT;

-- Add custom domain support
ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS custom_domain TEXT;

-- Add updated_at timestamp
ALTER TABLE businesses
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- Populate slug from name (create URL-friendly slugs)
UPDATE businesses
SET slug = LOWER(
  REGEXP_REPLACE(
    REGEXP_REPLACE(name, '[^a-zA-Z0-9\s-]', '', 'g'),
    '\s+', '-', 'g'
  )
)
WHERE slug IS NULL AND name IS NOT NULL;

-- Populate company_name from name
UPDATE businesses
SET company_name = name
WHERE company_name IS NULL AND name IS NOT NULL;

-- Populate logo_url from logo
UPDATE businesses
SET logo_url = logo
WHERE logo_url IS NULL AND logo IS NOT NULL;

-- Populate address from full_address
UPDATE businesses
SET address = full_address
WHERE address IS NULL AND full_address IS NOT NULL;

-- Handle slug conflicts by appending city
UPDATE businesses b1
SET slug = LOWER(
  REGEXP_REPLACE(
    REGEXP_REPLACE(b1.name || '-' || b1.city, '[^a-zA-Z0-9\s-]', '', 'g'),
    '\s+', '-', 'g'
  )
)
WHERE slug IN (
  SELECT slug
  FROM businesses
  WHERE slug IS NOT NULL
  GROUP BY slug
  HAVING COUNT(*) > 1
);

-- Create index on slug for fast lookups
CREATE INDEX IF NOT EXISTS idx_businesses_slug ON businesses(slug);

-- Create index on status
CREATE INDEX IF NOT EXISTS idx_businesses_status ON businesses(status);
