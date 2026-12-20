'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { MapPin, Heart, MessageCircle, Users } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/Button'

const artisans = [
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
  }
]

const craftCategories = [
  { id: 'all', name: 'All Crafts' },
  { id: 'painting', name: 'Wall Painting' },
  { id: 'dance', name: 'Folk Dance' },
  { id: 'bamboo', name: 'Bamboo Craft' },
  { id: 'handloom', name: 'Handloom' }
]

export function LocalArtisans() {
  const t = useTranslations('artisans')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id)
        : [...prev, id]
    )
  }

  const filteredArtisans = selectedCategory === 'all' 
    ? artisans 
    : artisans.filter(artisan => artisan.craft.toLowerCase().includes(selectedCategory))

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-8">
            {t('title')}
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {craftCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                selectedCategory === category.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-neutral-700 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Artisans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {filteredArtisans.map((artisan, index) => (
            <div 
              key={artisan.id}
              className="card-hover group animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={artisan.image}
                  alt={artisan.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(artisan.id)}
                  className="absolute bottom-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                >
                  <Heart 
                    className={`h-4 w-4 ${
                      favorites.includes(artisan.id) 
                        ? 'text-red-500 fill-current' 
                        : 'text-neutral-400'
                    }`} 
                  />
                </button>

              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                    {artisan.name}
                  </h3>
                </div>
                
                <p className="text-sm text-primary-600 font-medium mb-2">{artisan.craft}</p>
                
                <div className="flex items-center space-x-1 text-sm text-neutral-500 mb-3">
                  <MapPin className="h-4 w-4" />
                  <span>{artisan.location}</span>
                </div>

                <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
                  {artisan.description}
                </p>

                {/* Specialties */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-neutral-700 mb-2">{t('specialties')}:</h4>
                  <div className="flex flex-wrap gap-1">
                    {artisan.specialties.slice(0, 2).map((specialty) => (
                      <span 
                        key={specialty}
                        className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                    {artisan.specialties.length > 2 && (
                      <span className="text-xs text-neutral-500">
                        +{artisan.specialties.length - 2} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <Link href="/contact" className="block">
                  <Button size="sm" className="w-full">
                    <MessageCircle className="mr-1 h-3 w-3" />
                    {t('contact')}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4">
              {t('supportArtisans')}
            </h3>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Help preserve traditional crafts and support local communities by connecting 
              with our talented artisans. Book workshops, purchase authentic products, or simply learn their stories.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/artisans">
                <Button size="lg" className="group">
                  <Users className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  {t('browseAll')}
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg">
                  {t('becomeArtisan')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
