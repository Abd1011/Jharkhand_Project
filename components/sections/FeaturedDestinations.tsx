'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { useTranslations } from 'next-intl'
import { MapPin, Star, Clock, Users, ArrowRight, Heart } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { destinations as featuredDestinations } from '@/lib/data/destinations'


export function FeaturedDestinations() {
  const t = useTranslations('destinations')
  const tMap = useTranslations('map')
  const [favorites, setFavorites] = useState<number[]>(
    featuredDestinations.filter(d => d.isFavorite).map(d => d.id)
  )
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const categories = ['All', 'Natural Sites', 'Cultural Heritage', 'Wildlife', 'Adventure']
  const categoryLabel = (category: string) => {
    switch (category) {
      case 'All': return tMap('allCategories')
      case 'Natural Sites': return tMap('naturalSites')
      case 'Cultural Heritage': return tMap('culturalHeritage')
      case 'Wildlife': return tMap('wildlife')
      case 'Adventure': return tMap('adventure')
      default: return category
    }
  }
  
  const filteredDestinations = selectedCategory === 'All' 
    ? featuredDestinations 
    : featuredDestinations.filter(d => d.category === selectedCategory)

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id)
        : [...prev, id]
    )
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-8">
            {t('title')}
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed mb-8">
            {t('subtitle')}
          </p>
          
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-primary-50 hover:text-primary-600'
                }`}
              >
                {categoryLabel(category)}
              </button>
            ))}
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {filteredDestinations.map((destination, index) => (
            <div 
              key={destination.id}
              className="card-hover group animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-primary-600 px-3 py-1 rounded-full text-sm font-medium">
                    {destination.category}
                  </span>
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(destination.id)}
                  className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                >
                  <Heart 
                    className={`h-4 w-4 ${
                      favorites.includes(destination.id) 
                        ? 'text-red-500 fill-current' 
                        : 'text-neutral-400'
                    }`} 
                  />
                </button>

                {/* Rating */}
                <div className="absolute bottom-4 left-4 flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{destination.rating}</span>
                  <span className="text-xs text-neutral-500">({destination.reviews})</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {destination.name}
                </h3>
                <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
                  {destination.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {destination.highlights.slice(0, 2).map((highlight) => (
                    <span 
                      key={highlight}
                      className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full"
                    >
                      {highlight}
                    </span>
                  ))}
                  {destination.highlights.length > 2 && (
                    <span className="text-xs text-neutral-500">
                      +{destination.highlights.length - 2} more
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="flex items-center justify-between text-sm text-neutral-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{destination.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{destination.groupSize}</span>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-primary-600">{destination.price}</span>
                    <span className="text-sm text-neutral-500">{t('perPerson')}</span>
                  </div>
                  <Button size="sm" className="group">
                    {t('explore')}
                    <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/destinations">
            <Button variant="outline" size="lg" className="group">
              {t('viewAll')}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
