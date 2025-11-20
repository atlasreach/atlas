'use client'

import { Business } from '@/types/database'
import { Phone } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function FloatingCTA({ business }: { business: Business }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <>
      <a
        href={`tel:${business.phone}`}
        className={`fixed bottom-6 right-6 z-50 bg-primary text-white p-4 rounded-full shadow-2xl hover:bg-opacity-90 transition-all transform ${
          isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
        } sm:hidden`}
        aria-label="Call now"
      >
        <Phone size={24} />
      </a>

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-primary text-white p-4 shadow-2xl sm:hidden">
        <a
          href={`tel:${business.phone}`}
          className="flex items-center justify-center gap-2 font-bold text-lg"
        >
          <Phone size={20} />
          Call Now: {business.phone}
        </a>
      </div>
    </>
  )
}
