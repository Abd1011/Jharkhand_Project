import { notFound } from 'next/navigation'
import { unstable_setRequestLocale } from 'next-intl/server'
import Link from '@/components/ui/Link'
import { DestinationImage } from '@/components/ui/DestinationImage'
import { MapPin, Clock, Users, ArrowLeft, Calendar, Phone, Mail } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { destinations, destinationDetails, getDestination } from '@/lib/data/destinations'

export function generateStaticParams() {
  return destinations.map((destination) => ({ id: String(destination.id) }))
}

// Unknown ids return a static 404 from the CDN instead of calling a function
export const dynamicParams = false

interface DestinationPageProps {
  params: {
    id: string
    locale: string
  }
}

export default function DestinationPage({ params }: DestinationPageProps) {
  unstable_setRequestLocale(params.locale)

  const destination = getDestination(parseInt(params.id, 10))

  if (!destination) {
    notFound()
  }

  const detail = destinationDetails[destination.id] || {}
  const activities = detail.activities || destination.highlights
  const nearbyAttractions = detail.nearbyAttractions || destination.highlights
  const bestTimeToVisit = detail.bestTimeToVisit || 'October to March'
  const howToReach = detail.howToReach || 'Reach Ranchi by train or air, then continue by road. Contact us for route help.'
  const detailedDescription = detail.detailedDescription || destination.description

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <DestinationImage
          src={destination.image}
          alt={destination.name}
          category={destination.category}
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Back Button */}
        <div className="absolute top-6 left-6">
          <Link href="/destinations">
            <Button variant="outline" className="bg-white/90 backdrop-blur-sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Destinations
            </Button>
          </Link>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 text-white">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-primary-500 px-3 py-1 rounded-full text-sm font-medium">
                {destination.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {destination.name}
            </h1>
            
            <p className="text-xl text-neutral-200 max-w-2xl">
              {destination.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {destination.imageCredit && (
          <p className="-mt-6 mb-6 text-right text-xs text-neutral-500">
            Photo:{' '}
            <a
              href={destination.imageCredit.page}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary-600"
            >
              {destination.imageCredit.author}
            </a>
            {' · '}
            {destination.imageCredit.licenseUrl ? (
              <a
                href={destination.imageCredit.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-primary-600"
              >
                {destination.imageCredit.license}
              </a>
            ) : (
              destination.imageCredit.license
            )}
            {' · Wikimedia Commons'}
          </p>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="card p-8">
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">Overview</h2>
              <p className="text-neutral-700 leading-relaxed text-lg">
                {detailedDescription}
              </p>
            </div>

            {/* Highlights */}
            <div className="card p-8">
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {destination.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary-500 rounded-full" />
                    <span className="text-neutral-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div className="card p-8">
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">Activities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activities.map((activity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-secondary-500 rounded-full" />
                    <span className="text-neutral-700">{activity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Attractions */}
            <div className="card p-8">
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">Nearby Attractions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {nearbyAttractions.map((attraction, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-primary-500" />
                    <span className="text-neutral-700">{attraction}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <div className="card p-6 sticky top-6">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {destination.price}
                </div>
                <div className="text-neutral-600">per person</div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary-500" />
                  <span className="text-neutral-700">{destination.duration}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary-500" />
                  <span className="text-neutral-700">{destination.groupSize}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary-500" />
                  <span className="text-neutral-700">Best time: {bestTimeToVisit}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Link href="/bookings">
                  <Button className="w-full" size="lg">
                    Book Now
                  </Button>
                </Link>
              </div>
            </div>

            {/* Travel Info */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Travel Information</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-2">How to Reach</h4>
                  <p className="text-sm text-neutral-600">{howToReach}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-2">Best Time to Visit</h4>
                  <p className="text-sm text-neutral-600">{bestTimeToVisit}</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Need Help Planning?</h3>
              {detail.contactInfo ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-primary-500" />
                    <span className="text-sm text-neutral-600">{detail.contactInfo.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-primary-500" />
                    <span className="text-sm text-neutral-600">{detail.contactInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-neutral-600">{detail.contactInfo.website}</span>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-neutral-600">
                  Use our <Link href="/contact" className="text-primary-600 underline">contact page</Link> for help with routes, stays, and local guides.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
