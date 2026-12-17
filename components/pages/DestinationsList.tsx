'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { MapPin, Star, Clock, Users, Heart, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { getDestinationByName, type Destination } from '@/lib/data/destinations'

const nearbyDestinationNames = [
  'Netarhat',
  'Betalghat Waterfall',
  'Hazaribagh National Park',
  'Jagannath Temple',
  'Dassam Falls',
  'Palamau Tiger Reserve',
]

const destinations: Destination[] = nearbyDestinationNames
  .map((name) => getDestinationByName(name))
  .filter((destination): destination is Destination => Boolean(destination))


export function DestinationsList() {
  const [favorites, setFavorites] = useState<number[]>(
    destinations.filter(d => d.isFavorite).map(d => d.id)
  )

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id)
        : [...prev, id]
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-neutral-900">
          Nearby Destinations
        </h3>
        <span className="text-sm text-neutral-500">
          {destinations.length} found
        </span>
      </div>

      <div className="space-y-4 max-h-[500px] overflow-y-auto scrollbar-hide">
        {destinations.map((destination, index) => (
          <div 
            key={destination.id}
            className="card-hover group animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex">
              {/* Image */}
              <div className="w-24 h-24 relative flex-shrink-0">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  className="object-cover rounded-l-lg group-hover:scale-105 transition-transform duration-300"
                />
                {destination.isPopular && (
                  <div className="absolute top-1 left-1">
                    <span className="bg-secondary-500 text-white text-xs px-2 py-1 rounded-full">
                      Popular
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
                      {destination.name}
                    </h4>
                    <p className="text-sm text-primary-600 font-medium">{destination.category}</p>
                  </div>
                  <button
                    onClick={() => toggleFavorite(destination.id)}
                    className="p-1 hover:bg-neutral-100 rounded"
                  >
                    <Heart 
                      className={`h-4 w-4 ${
                        favorites.includes(destination.id) 
                          ? 'text-red-500 fill-current' 
                          : 'text-neutral-400'
                      }`} 
                    />
                  </button>
                </div>

                <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
                  {destination.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-neutral-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 text-yellow-500 fill-current" />
                    <span>{destination.rating}</span>
                    <span>({destination.reviews})</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{destination.distance}</span>
                  </div>
                </div>

                {/* Duration and Group Size */}
                <div className="flex items-center space-x-4 text-xs text-neutral-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{destination.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-3 w-3" />
                    <span>{destination.groupSize}</span>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className="font-semibold text-primary-600">{destination.price}</span>
                    {destination.price !== 'Free' && <span className="text-neutral-500">/person</span>}
                  </div>
                  <Link href={`/destinations/${destination.id}`}>
                    <Button size="sm" variant="outline" className="group">
                      View
                      <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-4">
        <Button variant="outline" size="sm">
          Load More Destinations
        </Button>
      </div>
    </div>
  )
}
