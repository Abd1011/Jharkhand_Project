'use client'

import { useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { Search, MapPin, BookOpen } from 'lucide-react'
import Link from '@/components/ui/Link'
import { destinations } from '@/lib/data/destinations'
import { blogPosts } from '@/lib/data/blog'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  className?: string
  placeholder?: string
}

export function SearchBar({
  className,
  placeholder = 'Search destinations, activities, or experiences...'
}: SearchBarProps) {
  const t = useTranslations('common')
  const locale = useLocale()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const query = searchQuery.trim().toLowerCase()

  const results = useMemo(() => {
    if (!query) return { destinations: [], posts: [] }
    const matchingDestinations = destinations
      .filter((destination) =>
        [destination.name, destination.category, destination.description].some((value) =>
          value.toLowerCase().includes(query)
        )
      )
      .slice(0, 4)
    const matchingPosts = blogPosts
      .filter((post) =>
        [post.title, post.excerpt, post.category].some((value) =>
          value.toLowerCase().includes(query)
        )
      )
      .slice(0, 3)
    return { destinations: matchingDestinations, posts: matchingPosts }
  }, [query])

  const hasResults = results.destinations.length > 0 || results.posts.length > 0

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const first = results.destinations[0]
    if (first) {
      setIsOpen(false)
      router.push(`/${locale}/destinations/${first.id}`)
    } else if (results.posts[0]) {
      setIsOpen(false)
      router.push(`/${locale}/blog/${results.posts[0].id}`)
    }
  }

  return (
    <div className={cn('relative', className)}>
      <form onSubmit={handleSearch} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setIsOpen(true)
            }}
            onFocus={() => setIsOpen(true)}
            onBlur={() => {
              // Delay closing so link clicks register
              blurTimer.current = setTimeout(() => setIsOpen(false), 150)
            }}
            placeholder={placeholder}
            aria-label={t('search')}
            className="w-full pl-10 pr-4 py-2.5 border border-neutral-200 rounded-full focus:ring-2 focus:ring-primary-500/70 focus:border-transparent bg-neutral-50/90 backdrop-blur-sm text-sm transition-shadow hover:bg-white focus:bg-white"
          />
        </div>

        {isOpen && query && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-neutral-200 z-50 max-h-96 overflow-y-auto">
            {hasResults ? (
              <div className="p-2">
                {results.destinations.map((destination) => (
                  <Link
                    key={`destination-${destination.id}`}
                    href={`/destinations/${destination.id}`}
                    onClick={() => {
                      if (blurTimer.current) clearTimeout(blurTimer.current)
                      setSearchQuery('')
                      setIsOpen(false)
                    }}
                    className="flex items-center space-x-2 p-2 hover:bg-neutral-50 rounded"
                  >
                    <MapPin className="h-4 w-4 text-primary-500 flex-shrink-0" />
                    <span className="text-sm text-neutral-900">{destination.name}</span>
                    <span className="text-xs text-neutral-500">{destination.category}</span>
                  </Link>
                ))}
                {results.posts.map((post) => (
                  <Link
                    key={`post-${post.id}`}
                    href={`/blog/${post.id}`}
                    onClick={() => {
                      if (blurTimer.current) clearTimeout(blurTimer.current)
                      setSearchQuery('')
                      setIsOpen(false)
                    }}
                    className="flex items-center space-x-2 p-2 hover:bg-neutral-50 rounded"
                  >
                    <BookOpen className="h-4 w-4 text-secondary-500 flex-shrink-0" />
                    <span className="text-sm text-neutral-900 line-clamp-1">{post.title}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="p-4 text-sm text-neutral-500">No destinations or stories found.</p>
            )}
          </div>
        )}
      </form>
    </div>
  )
}
