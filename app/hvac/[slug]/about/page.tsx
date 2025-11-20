import { notFound } from 'next/navigation'
import { getBusinessBySlug } from '@/lib/supabase'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingCTA from '@/components/FloatingCTA'
import { Shield, Clock, Award, Users, CheckCircle } from 'lucide-react'

export default async function AboutPage({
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
            About {business.company_name}
          </h1>
          <p className="text-xl">
            Your trusted HVAC partner in {business.city}, {business.state}
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose {business.company_name}?
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                At {business.company_name}, we're committed to providing exceptional HVAC services to homes and businesses throughout {business.city} and surrounding areas. Our team of certified technicians brings years of experience and dedication to every job.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Whether you need emergency repairs, routine maintenance, or a complete system installation, we have the expertise and equipment to get the job done right the first time.
              </p>
              <a
                href={`tel:${business.phone}`}
                className="inline-block bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-opacity"
              >
                Call {business.phone}
              </a>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <Shield className="text-primary mx-auto mb-3" size={40} />
                <div className="text-3xl font-bold text-gray-900 mb-1">100%</div>
                <div className="text-gray-600">Licensed & Insured</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <Clock className="text-primary mx-auto mb-3" size={40} />
                <div className="text-3xl font-bold text-gray-900 mb-1">24/7</div>
                <div className="text-gray-600">Emergency Service</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <Award className="text-primary mx-auto mb-3" size={40} />
                <div className="text-3xl font-bold text-gray-900 mb-1">5.0</div>
                <div className="text-gray-600">Average Rating</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <Users className="text-primary mx-auto mb-3" size={40} />
                <div className="text-3xl font-bold text-gray-900 mb-1">1000+</div>
                <div className="text-gray-600">Happy Customers</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Our Commitment to Excellence
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <CheckCircle className="text-accent mb-3" size={32} />
                <h4 className="font-bold text-gray-900 mb-2">Quality Workmanship</h4>
                <p className="text-gray-600">
                  Every job is completed to the highest standards with attention to detail and craftsmanship.
                </p>
              </div>
              <div>
                <CheckCircle className="text-accent mb-3" size={32} />
                <h4 className="font-bold text-gray-900 mb-2">Fair Pricing</h4>
                <p className="text-gray-600">
                  Transparent, competitive pricing with no hidden fees or surprise charges.
                </p>
              </div>
              <div>
                <CheckCircle className="text-accent mb-3" size={32} />
                <h4 className="font-bold text-gray-900 mb-2">Customer Satisfaction</h4>
                <p className="text-gray-600">
                  Your comfort and satisfaction are our top priorities on every single job.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer business={business} />
      <FloatingCTA business={business} />
    </div>
  )
}
