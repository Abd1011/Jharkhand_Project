// Saved itineraries are kept in the browser (localStorage).
// They are not sent to the server.

export const ITINERARIES_KEY = 'jharkhand_itineraries'
export const ITINERARIES_EVENT = 'jharkhand-itineraries-updated'

export type SavedItinerary = {
  id: string
  title: string
  description: string
  duration: number
  cost: number
  travelers: number
  destinations: string[]
  createdDate: string
  data: unknown
}

export function loadItineraries(): SavedItinerary[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(ITINERARIES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as SavedItinerary[]) : []
  } catch {
    return []
  }
}

export function saveItineraryRecord(record: SavedItinerary): SavedItinerary[] {
  const existing = loadItineraries()
  const next = [record, ...existing.filter((item) => item.id !== record.id)]
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(ITINERARIES_KEY, JSON.stringify(next))
      window.dispatchEvent(new Event(ITINERARIES_EVENT))
    } catch {
      // Storage may be full or blocked; callers handle it
    }
  }
  return next
}

export function deleteItineraryRecord(id: string): SavedItinerary[] {
  const next = loadItineraries().filter((item) => item.id !== id)
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(ITINERARIES_KEY, JSON.stringify(next))
      window.dispatchEvent(new Event(ITINERARIES_EVENT))
    } catch {
      // Ignore storage errors
    }
  }
  return next
}
