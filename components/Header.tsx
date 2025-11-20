import { Business } from '@/types/database'
import { Phone, Menu } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Header({ business }: { business: Business }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            {business.logo_url ? (
              <Image
                src={business.logo_url}
                alt={business.company_name}
                width={180}
                height={60}
                className="h-12 w-auto"
              />
            ) : (
              <span className="text-2xl font-bold text-gray-900">
                {business.company_name}
              </span>
            )}
          </div>

          <nav className="hidden lg:flex items-center space-x-5">
            <Link href={`/hvac/${business.slug}`} className="text-gray-700 hover:text-primary font-medium transition-colors text-sm">
              Home
            </Link>
            <Link href={`/hvac/${business.slug}/services`} className="text-gray-700 hover:text-primary font-medium transition-colors text-sm">
              Services
            </Link>
            <Link href={`/hvac/${business.slug}/areas`} className="text-gray-700 hover:text-primary font-medium transition-colors text-sm">
              Areas
            </Link>
            <Link href={`/hvac/${business.slug}/reviews`} className="text-gray-700 hover:text-primary font-medium transition-colors text-sm">
              Reviews
            </Link>
            <Link href={`/hvac/${business.slug}/financing`} className="text-gray-700 hover:text-primary font-medium transition-colors text-sm">
              Financing
            </Link>
            <Link href={`/hvac/${business.slug}/about`} className="text-gray-700 hover:text-primary font-medium transition-colors text-sm">
              About
            </Link>
            <Link href={`/hvac/${business.slug}/contact`} className="text-gray-700 hover:text-primary font-medium transition-colors text-sm">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${business.phone}`}
              className="hidden sm:flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              <Phone size={20} />
              {business.phone}
            </a>
            <button className="md:hidden p-2 text-gray-700">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
