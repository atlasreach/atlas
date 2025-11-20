'use client'

import { Business } from '@/types/database'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useState } from 'react'

type FormData = {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

export default function Contact({ business }: { business: Business }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setSubmitMessage('Sending your request...')
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setSubmitMessage('Thank you! We\'ll contact you soon.')
    reset()
    setIsSubmitting(false)
    
    setTimeout(() => setSubmitMessage(''), 3000)
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get Your Free Quote
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Contact us today for fast, reliable HVAC service
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-primary text-white rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <a href={`tel:${business.phone}`} className="flex items-start gap-4 hover:opacity-80 transition-opacity">
                  <Phone className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Phone</div>
                    <div className="text-lg">{business.phone}</div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <MapPin className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Address</div>
                    <div>{business.address}</div>
                    <div>{business.city}, {business.state} {business.postal_code}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Hours</div>
                    <div>24/7 Emergency Service</div>
                    <div className="text-sm opacity-90">Always here when you need us</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-accent bg-opacity-10 border-2 border-accent rounded-xl p-6">
              <h4 className="font-bold text-gray-900 text-lg mb-2">
                ⚡ Emergency Service Available
              </h4>
              <p className="text-gray-700 mb-4">
                HVAC emergency? We're available 24/7 for urgent repairs. Call now for immediate assistance.
              </p>
              <a
                href={`tel:${business.phone}`}
                className="inline-block bg-accent text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-opacity-90 transition-opacity"
              >
                Call Emergency Line
              </a>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-gray-50 rounded-2xl p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Name *
                  </label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Email *
                  </label>
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Phone *
                  </label>
                  <input
                    {...register('phone', { required: 'Phone is required' })}
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    placeholder="(555) 123-4567"
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Service Needed *
                  </label>
                  <select
                    {...register('service', { required: 'Please select a service' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  >
                    <option value="">Select a service...</option>
                    <option value="ac-repair">AC Repair</option>
                    <option value="heating-repair">Heating Repair</option>
                    <option value="installation">New System Installation</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="emergency">Emergency Service</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.service && (
                    <p className="text-red-600 text-sm mt-1">{errors.service.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                    placeholder="Tell us about your HVAC needs..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-opacity disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Request Free Quote'}
                </button>

                {submitMessage && (
                  <p className="text-center text-green-600 font-semibold">
                    {submitMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
