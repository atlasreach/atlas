import { Business } from '@/types/database'
import { Thermometer, Wind, Wrench, Snowflake, Flame, CheckCircle } from 'lucide-react'

const services = [
  {
    icon: Thermometer,
    title: 'AC Repair & Installation',
    description: 'Expert air conditioning repair, maintenance, and new system installation for maximum comfort.',
    features: ['Emergency AC Repair', 'System Installation', 'Annual Maintenance', 'Energy Efficiency Upgrades']
  },
  {
    icon: Flame,
    title: 'Heating Services',
    description: 'Complete heating solutions including furnace repair, heat pump service, and heating installation.',
    features: ['Furnace Repair', 'Heat Pump Service', 'Heating Installation', 'Thermostat Upgrades']
  },
  {
    icon: Wind,
    title: 'Air Quality Solutions',
    description: 'Improve your indoor air quality with duct cleaning, air purification, and ventilation services.',
    features: ['Duct Cleaning', 'Air Purifiers', 'Humidity Control', 'Ventilation Systems']
  },
  {
    icon: Wrench,
    title: 'HVAC Maintenance',
    description: 'Preventive maintenance plans to keep your system running efficiently year-round.',
    features: ['Seasonal Tune-Ups', 'Filter Replacement', 'System Inspections', 'Priority Service']
  },
  {
    icon: Snowflake,
    title: 'Emergency HVAC',
    description: '24/7 emergency HVAC repair service when you need it most. No overtime charges.',
    features: ['24/7 Availability', 'Same Day Service', 'No Overtime Fees', 'Licensed Technicians']
  },
  {
    icon: CheckCircle,
    title: 'Commercial HVAC',
    description: 'Complete commercial HVAC services for businesses, offices, and industrial facilities.',
    features: ['Commercial Repair', 'System Design', 'Planned Maintenance', 'Energy Audits']
  }
]

export default function Services({ business }: { business: Business }) {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our HVAC Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive heating, cooling, and air quality solutions for homes and businesses in {business.city}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="bg-primary bg-opacity-10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="text-primary" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="text-accent flex-shrink-0" size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href={`tel:${business.phone}`}
            className="inline-block bg-primary hover:bg-opacity-90 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg"
          >
            Call {business.phone} for Service
          </a>
        </div>
      </div>
    </section>
  )
}
