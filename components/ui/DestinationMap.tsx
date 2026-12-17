'use client'

import { useEffect, useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import 'leaflet/dist/leaflet.css'
import type { Map as LeafletMap, LayerGroup } from 'leaflet'
import type { Destination } from '@/lib/data/destinations'

export type MappableDestination = Destination & {
  coordinates: { lat: number; lng: number }
}

interface DestinationMapProps {
  destinations: MappableDestination[]
  className?: string
  emptyLabel?: string
  viewDetailsLabel?: string
}

const categoryColors: Record<string, string> = {
  natural: '#2F6A4A',
  cultural: '#C9613B',
  wildlife: '#D99A1E',
  adventure: '#C0392B',
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function DestinationMap({
  destinations,
  className = '',
  emptyLabel = 'No destinations match your filters.',
  viewDetailsLabel = 'View details',
}: DestinationMapProps) {
  const locale = useLocale()
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<LeafletMap | null>(null)
  const layerRef = useRef<LayerGroup | null>(null)
  const leafletRef = useRef<typeof import('leaflet') | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    import('leaflet').then((module) => {
      const L = module.default
      if (cancelled || !containerRef.current || mapRef.current) return

      leafletRef.current = L
      const map = L.map(containerRef.current, {
        center: [23.6, 85.3],
        zoom: 7,
        minZoom: 5,
        maxZoom: 16,
        scrollWheelZoom: false,
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map)

      layerRef.current = L.layerGroup().addTo(map)
      mapRef.current = map
      setReady(true)
    })

    return () => {
      cancelled = true
      mapRef.current?.remove()
      mapRef.current = null
      layerRef.current = null
      leafletRef.current = null
    }
  }, [])

  useEffect(() => {
    const L = leafletRef.current
    const map = mapRef.current
    const layer = layerRef.current
    if (!ready || !L || !map || !layer) return

    layer.clearLayers()
    const points: [number, number][] = []

    destinations.forEach((destination) => {
      const { lat, lng } = destination.coordinates
      points.push([lat, lng])

      const color = categoryColors[destination.mapCategory || 'natural'] || categoryColors.natural
      const icon = L.divIcon({
        className: 'destination-marker',
        html: `<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M12 1.5C7.9 1.5 4.5 4.9 4.5 9c0 5.4 7.5 13.5 7.5 13.5S19.5 14.4 19.5 9c0-4.1-3.4-7.5-7.5-7.5z" fill="${color}" stroke="#ffffff" stroke-width="1.5"/><circle cx="12" cy="9" r="2.6" fill="#ffffff"/></svg>`,
        iconSize: [34, 34],
        iconAnchor: [17, 33],
        popupAnchor: [0, -30],
      })

      const meta = [destination.type || destination.category, destination.distance]
        .filter(Boolean)
        .map((value) => escapeHtml(String(value)))
        .join(' &middot; ')

      const popup = `
        <div class="destination-popup">
          <p class="destination-popup__name">${escapeHtml(destination.name)}</p>
          <p class="destination-popup__meta">${meta}</p>
          <a class="destination-popup__link" href="/${locale}/destinations/${destination.id}/">${escapeHtml(viewDetailsLabel)}</a>
        </div>
      `

      L.marker([lat, lng], { icon, title: destination.name })
        .bindPopup(popup)
        .addTo(layer)
    })

    if (points.length > 0) {
      map.fitBounds(L.latLngBounds(points), { padding: [48, 48], maxZoom: 10 })
    } else {
      map.setView([23.6, 85.3], 7)
    }
  }, [ready, destinations, locale, viewDetailsLabel])

  return (
    <div className={`relative z-0 overflow-hidden ${className}`}>
      <div ref={containerRef} className="h-full w-full" />
      {ready && destinations.length === 0 && (
        <div className="pointer-events-none absolute inset-x-0 top-4 z-[800] flex justify-center px-4">
          <span className="rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-neutral-700 shadow-soft">
            {emptyLabel}
          </span>
        </div>
      )}
    </div>
  )
}
