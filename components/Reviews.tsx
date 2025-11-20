import { Business } from '@/types/database'
import { Star, Quote } from 'lucide-react'

const sampleReviews = [
  {
    name: 'John Anderson',
    rating: 5,
    date: '2 weeks ago',
    text: 'Outstanding service! Our AC went out during a heat wave and they had a technician here within 2 hours. Fixed it quickly and the price was very fair. Highly recommend!',
  },
  {
    name: 'Sarah Mitchell',
    rating: 5,
    date: '1 month ago',
    text: 'The best HVAC company we\'ve used. Professional, knowledgeable, and honest. They didn\'t try to sell us a new system when a repair would do. Will definitely use again!',
  },
  {
    name: 'Michael Torres',
    rating: 5,
    date: '1 month ago',
    text: 'Excellent furnace installation. The crew was professional, clean, and thorough. They explained everything and made sure we understood how to operate the new system. A+ service!',
  },
  {
    name: 'Emily Chen',
    rating: 5,
    date: '2 months ago',
    text: 'Emergency heating repair on a freezing night. They came out immediately and got our heat back on. The technician was friendly and explained what went wrong. Very grateful!',
  },
]

export default function Reviews({ business }: { business: Business }) {
  return (
    <section id="reviews" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-accent fill-accent" size={32} />
            ))}
          </div>
          <p className="text-xl text-gray-300">
            5.0 Average Rating • Trusted by hundreds of customers in {business.city}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sampleReviews.map((review, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-5 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-10"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="text-accent fill-accent" size={18} />
                ))}
              </div>
              <Quote className="text-accent mb-4" size={32} />
              <p className="text-gray-300 mb-4 leading-relaxed">
                "{review.text}"
              </p>
              <div className="border-t border-white border-opacity-10 pt-4">
                <div className="font-semibold text-white">{review.name}</div>
                <div className="text-sm text-gray-400">{review.date}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-300 mb-6">
            Ready to experience our 5-star service?
          </p>
          <a
            href={`tel:${business.phone}`}
            className="inline-block bg-accent hover:bg-opacity-90 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg"
          >
            Call {business.phone} Today
          </a>
        </div>
      </div>
    </section>
  )
}
