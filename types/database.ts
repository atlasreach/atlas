export type Database = {
  public: {
    Tables: {
      businesses: {
        Row: {
          id: string
          slug: string
          company_name: string
          phone: string
          address: string
          city: string
          state: string
          postal_code: string
          logo_url: string | null
          hero_image_url: string | null
          primary_color: string
          secondary_color: string
          accent_color: string
          place_id: string | null
          lat: number | null
          long: number | null
          status: 'preview' | 'paid'
          custom_domain: string | null
          created_at?: string
          updated_at?: string
        }
        Insert: {
          id?: string
          slug: string
          company_name: string
          phone: string
          address: string
          city: string
          state: string
          postal_code: string
          logo_url?: string | null
          hero_image_url?: string | null
          primary_color?: string
          secondary_color?: string
          accent_color?: string
          place_id?: string | null
          lat?: number | null
          long?: number | null
          status?: 'preview' | 'paid'
          custom_domain?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          company_name?: string
          phone?: string
          address?: string
          city?: string
          state?: string
          postal_code?: string
          logo_url?: string | null
          hero_image_url?: string | null
          primary_color?: string
          secondary_color?: string
          accent_color?: string
          place_id?: string | null
          lat?: number | null
          long?: number | null
          status?: 'preview' | 'paid'
          custom_domain?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

export type Business = Database['public']['Tables']['businesses']['Row']
