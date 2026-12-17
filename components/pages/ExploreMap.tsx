'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { DestinationMap, type MappableDestination } from '@/components/ui/DestinationMap'
import { getDestinationByName, type Destination } from '@/lib/data/destinations'

const mapDestinationNames = [
  'Netarhat',
  'Betalghat Waterfall',
  'Hazaribagh National Park',
  'Jagannath Temple',
  'Dassam Falls',
  'Palamau Tiger Reserve',
]

const mapDestinations: MappableDestination[] = mapDestinationNames
  .map((name) => getDestinationByName(name))
  .filter((destination): destination is Destination => Boolean(destination))
  .filter((destination): destination is MappableDestination => Boolean(destination.coordinates))

const mapCategories = [
  { id: 'all', name: 'All', color: 'bg-primary-500' },
  { id: 'natural', name: 'Natural', color: 'bg-green-500' },
  { id: 'cultural', name: 'Cultural', color: 'bg-orange-500' },
  { id: 'wildlife', name: 'Wildlife', color: 'bg-yellow-500' },
  { id: 'adventure', name: 'Adventure', color: 'bg-red-500' },
]

export function ExploreMap() {
  const t = useTranslations('map')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categoryLabel = (id: string, fallback: string) => {
    switch (id) {
      case 'all': return t('allCategories')
      case 'natural': return t('naturalSites')
      case 'cultural': return t('culturalHeritage')
      case 'wildlife': return t('wildlife')
      case 'adventure': return t('adventure')
      default: return fallback
    }
  }

  const filteredDestinations = selectedCategory === 'all'
    ? mapDestinations
    : mapDestinations.filter((dest) => (dest.mapCategory || 'natural') === selectedCategory)

  return (
    <div className="space-y-4">
      {/* Category Filter */}
      <div className="card p-4">
        <div className="flex flex-wrap gap-2">
          {mapCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              aria-pressed={selectedCategory === category.id}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                selectedCategory === category.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              <span className={`h-3 w-3 rounded-full ${category.color}`} />
              <span>{categoryLabel(category.id, category.name)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="card h-[600px] overflow-hidden">
        <DestinationMap
          destinations={filteredDestinations}
          className="h-full w-full"
          emptyLabel={t('noResults')}
          viewDetailsLabel={t('viewDetails')}
        />
      </div>
    </div>
  )
}
