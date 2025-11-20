import { Business } from '@/types/database'
import { MapPin } from 'lucide-react'

export default function ServiceAreas({ business }: { business: Business }) {
  const nearbyAreas = [
    `${business.city} Center`,
    `${business.city} North`,
    `${business.city} South`,
    `${business.city} East`,
    `${business.city} West`,
    `Greater ${business.city} Area`,
    `${business.city} County`,
    `${business.state} Region`
  ]

  return (
    <section id="areas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Areas We Serve
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Proudly serving {business.city}, {business.state} and surrounding communities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-gray-100 rounded-2xl p-8">
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="text-primary flex-shrink-0" size={32} />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {business.company_name}
                  </h3>
                  <p className="text-gray-600">
                    {business.address}<br />
                    {business.city}, {business.state} {business.postal_code}
                  </p>
                </div>
              </div>

              {business.lat && business.long && (
                <div className="aspect-video bg-gradient-to-br from-primary to-secondary rounded-lg overflow-hidden flex items-center justify-center text-white p-8">
                  <div className="text-center">
                    <MapPin size={48} className="mx-auto mb-3 text-accent" />
                    <p className="font-semibold mb-1">
                      {business.city}, {business.state}
                    </p>
                    <p className="text-sm opacity-90">
                      Coordinates: {business.lat.toFixed(4)}, {business.long.toFixed(4)}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${business.lat},${business.long}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-4 bg-white text-primary px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Service Coverage Area
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {nearbyAreas.map((area, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-gray-700 bg-gray-50 rounded-lg p-3"
                >
                  <MapPin className="text-accent flex-shrink-0" size={18} />
                  <span>{area}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-primary bg-opacity-10 border-2 border-primary rounded-xl p-6">
              <h4 className="font-bold text-gray-900 mb-2 text-lg">
                24/7 Emergency Service
              </h4>
              <p className="text-gray-700 mb-4">
                We provide fast, reliable HVAC service throughout the entire {business.city} area.
              </p>
              <a
                href={`tel:${business.phone}`}
                className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-opacity"
              >
                Call {business.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
