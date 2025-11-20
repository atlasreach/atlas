import { Business } from '@/types/database'
import { Phone, MapPin, Mail } from 'lucide-react'

export default function Footer({ business }: { business: Business }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">{business.company_name}</h3>
            <p className="text-gray-400 mb-4">
              Your trusted HVAC experts in {business.city}, {business.state}
            </p>
            <div className="flex items-center gap-2 text-gray-400">
              <Phone size={18} />
              <a href={`tel:${business.phone}`} className="hover:text-white transition-colors">
                {business.phone}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#services" className="hover:text-white transition-colors">AC Repair & Installation</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Heating Services</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Air Quality Solutions</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">HVAC Maintenance</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Emergency Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Service Area</h4>
            <div className="flex items-start gap-2 text-gray-400 mb-4">
              <MapPin size={18} className="flex-shrink-0 mt-1" />
              <div>
                <div>{business.address}</div>
                <div>{business.city}, {business.state} {business.postal_code}</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Serving {business.city} and surrounding areas
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© {currentYear} {business.company_name}. All rights reserved.</p>
          <p className="text-sm mt-2">
            Licensed & Insured HVAC Contractor | 24/7 Emergency Service
          </p>
        </div>
      </div>
    </footer>
  )
}
