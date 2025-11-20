import { notFound } from 'next/navigation'
import { getBusinessBySlug } from '@/lib/supabase'
import { Business } from '@/types/database'
import { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const business = await getBusinessBySlug(params.slug)

  if (!business) {
    return {
      title: 'Business Not Found',
    }
  }

  const robotsContent = business.status === 'preview' 
    ? 'noindex, nofollow' 
    : 'index, follow'

  return {
    title: `${business.company_name} | HVAC Services in ${business.city}, ${business.state}`,
    description: `Professional HVAC services by ${business.company_name}. Heating, cooling, and air conditioning repair in ${business.city}, ${business.state}. Call ${business.phone} for emergency service.`,
    robots: robotsContent,
    openGraph: {
      title: `${business.company_name} - HVAC Services`,
      description: `Professional HVAC services in ${business.city}, ${business.state}`,
      images: business.hero_image_url ? [business.hero_image_url] : [],
    },
  }
}

export default async function HVACLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { slug: string }
}) {
  const business = await getBusinessBySlug(params.slug)

  if (!business) {
    notFound()
  }

  return (
    <>
      <style jsx global>{`
        :root {
          --color-primary: ${business.primary_color};
          --color-secondary: ${business.secondary_color};
          --color-accent: ${business.accent_color};
        }
      `}</style>
      {children}
    </>
  )
}
