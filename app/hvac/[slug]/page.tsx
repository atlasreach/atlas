import { notFound } from 'next/navigation'
import { getBusinessBySlug } from '@/lib/supabase'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import ServiceAreas from '@/components/ServiceAreas'
import Reviews from '@/components/Reviews'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import FloatingCTA from '@/components/FloatingCTA'

export default async function ContractorHomePage({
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
      <Hero business={business} />
      <Services business={business} />
      <ServiceAreas business={business} />
      <Reviews business={business} />
      <Contact business={business} />
      <Footer business={business} />
      <FloatingCTA business={business} />
    </div>
  )
}
