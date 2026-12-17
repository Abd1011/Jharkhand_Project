import { MapPin, MessageCircle } from 'lucide-react'
import Link from '@/components/ui/Link'

const quickLinks = [
  { title: 'Trip Planner', href: '/itineraries' },
  { title: 'Travel Stories & Tips', href: '/blog' },
  { title: 'Group Bookings', href: '/bookings' },
  { title: 'Explore Destinations', href: '/explore' }
]

export function ContactInfo() {
  return (
    <div className="space-y-8">
      {/* Contact Information */}
      <div className="card p-8">
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">
          Contact Information
        </h2>

        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <MapPin className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900 mb-2">
              Office Address
            </h3>
            <div className="space-y-1 text-sm text-neutral-600">
              <p>Jharkhand Tourism Board</p>
              <p>Ranchi, Jharkhand 834001</p>
              <p>India</p>
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm text-neutral-600">
          Send us a message with the form and we will reply by email.
        </p>
      </div>

      {/* Quick Links */}
      <div className="card p-8">
        <h3 className="text-xl font-bold text-neutral-900 mb-4">
          Quick Links
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="flex items-center space-x-2 p-3 rounded-lg hover:bg-neutral-50 transition-colors duration-200 group"
            >
              <MessageCircle className="h-4 w-4 text-primary-500 group-hover:text-primary-600" />
              <span className="text-sm text-neutral-700 group-hover:text-primary-600">
                {link.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
