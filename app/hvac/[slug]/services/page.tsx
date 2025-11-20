import { notFound } from 'next/navigation'
import { getBusinessBySlug } from '@/lib/supabase'
import Header from '@/components/Header'
import Services from '@/components/Services'
import Footer from '@/components/Footer'
import FloatingCTA from '@/components/FloatingCTA'
import { Phone } from 'lucide-react'

export default async function ServicesPage({
  params,
}: {
  params: { slug: string }
}) {
  const business = await getBusinessBySlug(params.slug)

  if (!business) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <Header business={business} />
      
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our HVAC Services
          </h1>
          <p className="text-xl mb-6">
            Professional heating, cooling, and air quality solutions in {business.city}, {business.state}
          </p>
          <a
            href={`tel:${business.phone}`}
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            <Phone size={20} />
            Call {business.phone}
          </a>
        </div>
      </div>

      <Services business={business} />
      <Footer business={business} />
      <FloatingCTA business={business} />
    </div>
  )
}
