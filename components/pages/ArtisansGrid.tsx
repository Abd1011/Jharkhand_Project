'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { MapPin, Heart, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const crafts = [
  {
    id: 1,
    name: 'Sohrai & Kohbar Painting',
    craft: 'Wall Painting',
    location: 'Hazaribagh',
    image: '/images/site/sohrai-painting.jpg',
    specialties: ['Sohrai murals', 'Kohbar art', 'Clay relief'],
    description: 'Wall paintings made by village women in Hazaribagh for harvest and marriage festivals.'
  },
  {
    id: 2,
    name: 'Chhau Dance',
    craft: 'Folk Dance',
    location: 'Seraikela',
    image: '/images/site/chhau-dance.jpg',
    specialties: ['Masked dance', 'Martial movement', 'Folk epics'],
    description: 'A masked dance drama from Seraikela that retells the Ramayana, Mahabharata and local stories.'
  },
  {
    id: 3,
    name: 'Bamboo Craft',
    craft: 'Bamboo Craft',
    location: 'Dumka',
    image: '/images/site/bamboo-craft-dumka.jpg',
    specialties: ['Baskets', 'Mats', 'Home Decor'],
    description: 'Bamboo products made by women artisans in Dumka from locally grown bamboo.'
  },
  {
    id: 4,
    name: 'Tussar Silk',
    craft: 'Handloom',
    location: 'Seraikela-Kharsawan',
    image: '/images/site/tussar-silk.jpg',
    specialties: ['Tussar silk', 'Handloom weaving', 'Natural dye'],
    description: 'Tussar silk reared and woven in the Kuchai area of Seraikela-Kharsawan district.'
  },
  {
    id: 5,
    name: 'Sohrai Folk Art',
    craft: 'Wall Painting',
    location: 'Hazaribagh',
    image: '/images/site/sohrai-kohbar.jpg',
    specialties: ['Folk painting', 'Natural colours', 'Traditional motifs'],
    description: 'Sohrai and Kohbar motifs painted with natural clay and plant colours.'
  }
]

export function ArtisansGrid() {
  const [favorites, setFavorites] = useState<number[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id)
        : [...prev, id]
    )
  }

  const sortedCrafts = [...crafts].sort((a, b) => a.name.localeCompare(b.name))

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-neutral-600">
            {sortedCrafts.length} crafts found
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`p-2 rounded-lg ${
                viewMode === 'grid' 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                <div className="bg-current rounded-sm" />
                <div className="bg-current rounded-sm" />
                <div className="bg-current rounded-sm" />
                <div className="bg-current rounded-sm" />
              </div>
            </button>
            <button
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`p-2 rounded-lg ${
                viewMode === 'list' 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              <div className="w-4 h-4 flex flex-col space-y-0.5">
                <div className="w-full h-1 bg-current rounded-sm" />
                <div className="w-full h-1 bg-current rounded-sm" />
                <div className="w-full h-1 bg-current rounded-sm" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Crafts Grid/List */}
      <div className={
        viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
          : 'space-y-6'
      }>
        {sortedCrafts.map((item, index) => (
          <div 
            key={item.id}
            className={`card-hover group animate-fade-in ${
              viewMode === 'list' ? 'flex' : ''
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Image */}
            <div className={`relative overflow-hidden ${
              viewMode === 'grid' 
                ? 'h-64' 
                : 'w-48 h-32 flex-shrink-0'
            }`}>
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(item.id)}
                aria-label={`Save ${item.name}`}
                className="absolute bottom-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
              >
                <Heart 
                  className={`h-4 w-4 ${
                    favorites.includes(item.id) 
                      ? 'text-red-500 fill-current' 
                      : 'text-neutral-400'
                  }`} 
                />
              </button>
            </div>

            {/* Content */}
            <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
              <h3 className="text-xl font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                {item.name}
              </h3>
              
              <p className="text-primary-600 font-medium mb-2">{item.craft}</p>
              
              <div className="flex items-center space-x-1 text-sm text-neutral-500 mb-3">
                <MapPin className="h-4 w-4" />
                <span>{item.location}</span>
              </div>

              <p className="text-sm text-neutral-600 mb-4">
                {item.description}
              </p>

              {/* Specialties */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold text-neutral-700 mb-2">Specialties:</h4>
                <div className="flex flex-wrap gap-1">
                  {item.specialties.map((specialty) => (
                    <span 
                      key={specialty}
                      className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <Link href="/contact" className="block">
                <Button size="sm" className="w-full">
                  <MessageCircle className="mr-1 h-3 w-3" />
                  Contact
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
