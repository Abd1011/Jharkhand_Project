'use client'

import { useState, useEffect } from 'react'
import { MapPin, ArrowRight, BookOpen } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { SearchBar } from '@/components/ui/SearchBar'
import Link from '@/components/ui/Link'

const heroImages = [
  {
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    alt: 'Jharkhand forest landscape',
    title: 'Pristine Natural Beauty'
  },
  {
    url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    alt: 'Tribal cultural heritage',
    title: 'Rich Cultural Heritage'
  },
  {
    url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    alt: 'Adventure activities in Jharkhand',
    title: 'Thrilling Adventures'
  }
]

export function Hero() {
  const t = useTranslations('hero')
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
              index === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image.url}
              alt={image.alt}
              className={`w-full h-full object-cover transition-transform duration-[7000ms] ease-out ${
                index === currentImage ? 'scale-105' : 'scale-100'
              }`}
            />
          </div>
        ))}
        {/* Rich vignette: deep forest green at top, warm charcoal at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/70 via-neutral-900/45 to-neutral-900/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(15,23,18,0.55)_100%)]" />
      </div>

      {/* Decorative pattern */}
      <div className="absolute inset-0 hero-pattern opacity-20" />

      {/* Soft glow behind content */}
      <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary-400/20 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 mb-8 backdrop-blur-md animate-fade-in">
            <MapPin className="h-3.5 w-3.5 text-secondary-300" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-beige-50">
              Discover Jharkhand
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)] animate-fade-in">
            {t('title')}
          </h1>

          {/* Ornamental divider */}
          <div className="mx-auto mb-6 flex items-center justify-center gap-2">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-secondary-300/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-secondary-300" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-secondary-300/80" />
          </div>

          {/* Subtitle */}
          <p className="text-lg md:text-2xl text-beige-50/90 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            {t('subtitle')}
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <SearchBar
              placeholder={t('searchPlaceholder')}
              className="w-full [&_input]:h-14 [&_input]:rounded-2xl [&_input]:pl-12 [&_input]:text-base [&_input]:shadow-lift [&_input]:border-white/60 [&_input]:bg-white"
            />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/explore" className="btn-primary group px-8 py-3.5 text-base shadow-lift">
              {t('startJourney')}
              <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/60 bg-white/10 px-8 py-3.5 text-base font-semibold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primary-800 active:translate-y-0"
            >
              <BookOpen className="mr-1 h-5 w-5" />
              {t('watchStory')}
            </Link>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/40">
          <div className="w-1 h-2.5 bg-white/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
