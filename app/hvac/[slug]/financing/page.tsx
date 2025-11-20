import { notFound } from 'next/navigation'
import { getBusinessBySlug } from '@/lib/supabase'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingCTA from '@/components/FloatingCTA'
import { CreditCard, CheckCircle, Phone } from 'lucide-react'

export default async function FinancingPage({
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
            HVAC Financing Options
          </h1>
          <p className="text-xl">
            Affordable payment plans for your new HVAC system
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <CreditCard className="mx-auto text-primary mb-4" size={64} />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Flexible Financing for Your Comfort
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't let budget concerns prevent you from getting the HVAC system you need. We offer flexible financing options to make your investment more affordable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-primary transition-colors">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Easy Application</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Quick online application process</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Fast approval decisions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Minimal paperwork required</span>
                </li>
              </ul>
            </div>

            <div className="bg-primary text-white rounded-xl p-8 transform scale-105 shadow-xl">
              <div className="bg-accent text-gray-900 px-3 py-1 rounded-full inline-block font-bold text-sm mb-4">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-4">Low Monthly Payments</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>Competitive interest rates</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>Terms up to 120 months</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>No prepayment penalties</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-primary transition-colors">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Special Offers</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Seasonal promotions available</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">0% APR options for qualified buyers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Deferred payment plans</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                Call us today to discuss your financing options and find the perfect payment plan for your new HVAC system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`tel:${business.phone}`}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-opacity"
                >
                  <Phone size={20} />
                  Call {business.phone}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 bg-white border-2 border-primary text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-50 transition-colors"
                >
                  Request Information
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center text-sm text-gray-500">
            <p>Financing subject to credit approval. Terms and conditions apply.</p>
          </div>
        </div>
      </section>

      <Footer business={business} />
      <FloatingCTA business={business} />
    </div>
  )
}
