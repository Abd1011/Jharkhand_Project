'use client'

import { useEffect, useState } from 'react'
import { Calendar, Users, DollarSign, Trash2, Share2, Download, Clock } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import {
  deleteItineraryRecord,
  ITINERARIES_EVENT,
  loadItineraries,
  type SavedItinerary,
} from '@/lib/itineraryStorage'

export function SavedItineraries() {
  const [itineraries, setItineraries] = useState<SavedItinerary[]>([])
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'cost'>('date')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const refresh = () => setItineraries(loadItineraries())
    refresh()
    window.addEventListener(ITINERARIES_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(ITINERARIES_EVENT, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const sortedItineraries = [...itineraries].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.title.localeCompare(b.title)
      case 'cost':
        return a.cost - b.cost
      default:
        return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()
    }
  })

  const handleDelete = (id: string) => {
    if (confirm('Delete this saved itinerary?')) {
      setItineraries(deleteItineraryRecord(id))
    }
  }

  const handleShare = async (itinerary: SavedItinerary) => {
    const text = `${itinerary.title} — ${itinerary.description} Destinations: ${
      itinerary.destinations.join(', ') || 'none'
    }`
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Itinerary summary copied to clipboard.')
    } catch {
      setMessage('Could not copy to clipboard. Your browser blocked it.')
    }
  }

  const handleExport = (itinerary: SavedItinerary) => {
    const blob = new Blob([JSON.stringify(itinerary, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${itinerary.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'itinerary'}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="card p-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-neutral-900">Saved Itineraries</h2>
        {itineraries.length > 0 && (
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'name' | 'cost')}
            className="px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="date">Sort by Date</option>
            <option value="name">Sort by Name</option>
            <option value="cost">Sort by Cost</option>
          </select>
        )}
      </div>

      {message && (
        <p className="text-sm text-primary-700 bg-primary-50 border border-primary-200 rounded-lg p-3 mb-6">
          {message}
        </p>
      )}

      {sortedItineraries.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="h-16 w-16 mx-auto mb-4 text-neutral-300" />
          <h3 className="text-lg font-semibold text-neutral-900 mb-2">No Saved Itineraries</h3>
          <p className="text-neutral-600 mb-6">
            Saved itineraries appear here. They are stored in this browser only.
          </p>
          <Button onClick={() => document.getElementById('trip-planner')?.scrollIntoView({ behavior: 'smooth' })}>
            Go to Trip Planner
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedItineraries.map((itinerary) => (
            <div key={itinerary.id} className="card-hover p-6 flex flex-col">
              <h3 className="text-xl font-bold text-neutral-900 mb-2">
                {itinerary.title}
              </h3>

              <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
                {itinerary.description}
              </p>

              {itinerary.destinations.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {itinerary.destinations.slice(0, 3).map((destination) => (
                    <span
                      key={destination}
                      className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full"
                    >
                      {destination}
                    </span>
                  ))}
                  {itinerary.destinations.length > 3 && (
                    <span className="text-xs text-neutral-500">
                      +{itinerary.destinations.length - 3} more
                    </span>
                  )}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 mb-5 text-sm text-neutral-500">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{itinerary.duration} days</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{itinerary.travelers} people</span>
                </div>
                <div className="flex items-center space-x-1">
                  <DollarSign className="h-4 w-4" />
                  <span>₹{itinerary.cost.toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{new Date(itinerary.createdDate).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-end space-x-1">
                <button
                  onClick={() => handleShare(itinerary)}
                  className="p-2 text-neutral-400 hover:text-primary-600 transition-colors"
                  title="Copy summary"
                >
                  <Share2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleExport(itinerary)}
                  className="p-2 text-neutral-400 hover:text-primary-600 transition-colors"
                  title="Export JSON"
                >
                  <Download className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(itinerary.id)}
                  className="p-2 text-neutral-400 hover:text-red-600 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
