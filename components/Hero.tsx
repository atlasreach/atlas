import { Business } from '@/types/database'
import { Phone, Clock, Shield } from 'lucide-react'
import Image from 'next/image'

export default function Hero({ business }: { business: Business }) {
  const heroImage = business.hero_image_url || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070'

  return (
    <section className="relative bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage}
          alt="HVAC Services"
          fill
          className="object-cover opacity-40"
          priority
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="inline-block bg-accent text-gray-900 px-4 py-2 rounded-full font-semibold mb-6 text-sm">
            ⚡ 24/7 Emergency Service Available
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Expert HVAC Services in {business.city}, {business.state}
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Heating, Cooling & Air Conditioning Repair by {business.company_name}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href={`tel:${business.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-opacity-90 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-xl"
            >
              <Phone size={24} />
              Call Now: {business.phone}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Get Free Quote
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <Clock className="text-accent flex-shrink-0" size={32} />
              <div>
                <div className="font-bold">24/7 Emergency</div>
                <div className="text-sm text-gray-300">Always Available</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <Shield className="text-accent flex-shrink-0" size={32} />
              <div>
                <div className="font-bold">Licensed & Insured</div>
                <div className="text-sm text-gray-300">Certified Experts</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <Phone className="text-accent flex-shrink-0" size={32} />
              <div>
                <div className="font-bold">Same Day Service</div>
                <div className="text-sm text-gray-300">Fast Response</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
