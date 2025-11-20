# Setup Instructions for HVAC Contractor Websites

## 1. Supabase Setup

### Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the database to be provisioned

### Run the Database Setup
1. Go to the SQL Editor in your Supabase dashboard
2. Copy the contents of `database-setup.sql`
3. Paste and run the SQL to create the `businesses` table with sample data

### Get Your Supabase Credentials
1. In Supabase, go to Project Settings → API
2. Copy your `Project URL` (this is your SUPABASE_URL)
3. Copy your `anon public` key (this is your SUPABASE_ANON_KEY)

## 2. Environment Variables

### Add Secrets in Replit
1. Click the "Secrets" (lock icon) in the left sidebar
2. Add the following secrets:

```
SUPABASE_URL=your-project-url-here
SUPABASE_ANON_KEY=your-anon-key-here
```

Example:
```
SUPABASE_URL=https://abcdefghijklmnop.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 3. Test the Application

### Test with Path-based URL
1. Visit: `/hvac/riley-heating-air`
2. You should see the fully branded HVAC website

### Test Other Sample Contractors
- `/hvac/comfort-zone-hvac` (status: paid)
- `/hvac/cool-breeze-ac` (status: preview)

### Test Subdomain Routing
1. In production with a custom domain, subdomains will work automatically
2. Example: `riley-heating-air.atlasgrowth.ai` will show the same site as `/hvac/riley-heating-air`

## 4. Add New Contractors

### Via Supabase Dashboard
1. Go to Table Editor → businesses
2. Click "Insert row"
3. Fill in the required fields:
   - **slug**: lowercase, kebab-case (e.g., "johns-hvac-service")
   - **company_name**: Display name (e.g., "John's HVAC Service")
   - **phone**: Phone number with formatting
   - **address, city, state, postal_code**: Full address
   - **primary_color, secondary_color, accent_color**: Hex colors (e.g., "#FF0000")
   - **status**: "preview" or "paid"

### Via SQL
```sql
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
  'your-contractor-slug',
  'Your Contractor Name',
  '(555) 555-5555',
  '123 Your Street',
  'Your City',
  'ST',
  '12345',
  '#DC2626',
  '#1E40AF',
  '#F59E0B',
  'preview'
);
```

## 5. SEO & Google Indexing

### Preview Status (Default)
- **Status**: `preview`
- **SEO**: Blocked from Google (noindex, nofollow)
- **Use case**: Testing and showing clients before they pay

### Paid Status
- **Status**: `paid`
- **SEO**: Full indexing enabled
- **Use case**: Live, production websites for paying clients

To change status:
```sql
UPDATE businesses 
SET status = 'paid' 
WHERE slug = 'riley-heating-air';
```

## 6. Customization Options

### Logo
- Upload logo to Supabase Storage or use any image URL
- Set `logo_url` field to the full URL

### Hero Image
- Upload custom hero image or leave null for default stock image
- Set `hero_image_url` field to the full URL

### Brand Colors
- Customize three colors per contractor:
  - `primary_color`: Main brand color (buttons, highlights)
  - `secondary_color`: Secondary brand color
  - `accent_color`: Accent color (badges, urgency elements)
- Use hex format: `#FF0000`

### Google Reviews (Coming Soon)
- Set `place_id` to the contractor's Google Place ID
- Reviews will display automatically

### Location Map
- Set `lat` and `long` for map integration
- Get coordinates from Google Maps

## 7. Deployment

### Deploy to Production
1. Click "Deploy" in Replit
2. Your website will be live at your Replit deployment URL
3. Configure custom domain in Replit deployment settings

### Custom Domains (Future)
- Set `custom_domain` field for paid contractors
- Configure DNS to point to your deployment
- Each contractor can have their own domain

## 8. Next Steps

Once you have the basic system running:
1. Connect Google Places API for real reviews
2. Add Google Maps API key for interactive maps
3. Set up email notifications for contact form submissions
4. Create an admin dashboard for managing contractors
5. Add analytics tracking

## Support

For issues or questions, check:
- `replit.md` - Project documentation
- Supabase Dashboard - Database logs and queries
- Next.js console - Application logs
