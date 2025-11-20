import { notFound } from 'next/navigation'
import { getBusinessBySlug } from '@/lib/supabase'
import Header from '@/components/Header'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import FloatingCTA from '@/components/FloatingCTA'

export default async function ContactPage({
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
            Contact Us
          </h1>
          <p className="text-xl">
            Get in touch with {business.company_name} for all your HVAC needs
          </p>
        </div>
      </div>

      <Contact business={business} />
      <Footer business={business} />
      <FloatingCTA business={business} />
    </div>
  )
}
