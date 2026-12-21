'use client'

import { useState, useEffect, useRef } from 'react'
import { Plus, Calendar, MapPin, Clock, DollarSign, Save, Download, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { loadItineraries, saveItineraryRecord } from '@/lib/itineraryStorage'

interface ItineraryDay {
  id: string
  date: string
  activities: Activity[]
}

interface Activity {
  id: string
  name: string
  type: 'destination' | 'activity' | 'accommodation' | 'meal' | 'transport'
  duration: number // in hours
  cost: number
  location: string
  description: string
  time: string
}

const MIN_DAYS = 1
const MAX_DAYS = 30
const DEFAULT_DURATION = 3

let idCounter = 0
function makeId(prefix: string) {
  idCounter += 1
  return `${prefix}-${Date.now()}-${idCounter}`
}

function toLocalDateString(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function createDay(offsetFromToday: number): ItineraryDay {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() + offsetFromToday)
  return {
    id: makeId('day'),
    date: toLocalDateString(date),
    activities: [],
  }
}

function createDays(count: number, startOffset = 0): ItineraryDay[] {
  return Array.from({ length: count }, (_, index) => createDay(startOffset + index))
}

function clampDuration(value: number) {
  if (!Number.isFinite(value)) return MIN_DAYS
  return Math.min(MAX_DAYS, Math.max(MIN_DAYS, Math.floor(value)))
}

function formatDayDate(isoDate: string) {
  if (!isoDate) return ''
  const date = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(date.getTime())) return isoDate
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const sampleActivities = [
  {
    id: '1',
    name: 'Netarhat Hill Station',
    type: 'destination' as const,
    duration: 4,
    cost: 2000,
    location: 'Netarhat',
    description: 'Visit the Queen of Chotanagpur with breathtaking sunrise views',
    time: '06:00'
  },
  {
    id: '2',
    name: 'Hirni Falls',
    type: 'destination' as const,
    duration: 3,
    cost: 1500,
    location: 'Hirni Falls',
    description: '37-metre forest waterfall near Khunti, perfect for photography',
    time: '10:00'
  },
  {
    id: '3',
    name: 'Local Tribal Village Visit',
    type: 'activity' as const,
    duration: 2,
    cost: 800,
    location: 'Tribal Village',
    description: 'Experience authentic tribal culture and traditions',
    time: '14:00'
  },
  {
    id: '4',
    name: 'Traditional Lunch',
    type: 'meal' as const,
    duration: 1,
    cost: 500,
    location: 'Local Restaurant',
    description: 'Authentic Jharkhand cuisine',
    time: '12:00'
  }
]

export function ItineraryBuilder() {
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([])
  const [selectedDay, setSelectedDay] = useState(0)
  const [showAddActivity, setShowAddActivity] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [durationInput, setDurationInput] = useState(String(DEFAULT_DURATION))
  const [tripDetails, setTripDetails] = useState({
    title: '',
    budget: 10000,
    travelers: 2
  })
  const hasSeeded = useRef(false)

  // Start with the default number of days so the planner is ready to use at once.
  useEffect(() => {
    if (hasSeeded.current) return
    hasSeeded.current = true
    setItinerary(createDays(DEFAULT_DURATION))
  }, [])

  const applyDuration = (rawValue: string) => {
    const duration = clampDuration(parseInt(rawValue, 10))
    setDurationInput(String(duration))

    if (duration === itinerary.length) return

    if (duration < itinerary.length) {
      const daysWithActivities = itinerary.slice(duration).filter((day) => day.activities.length > 0).length
      if (
        daysWithActivities > 0 &&
        !window.confirm('Removing these days will also remove their planned activities. Continue?')
      ) {
        setDurationInput(String(itinerary.length))
        return
      }
      setItinerary((prev) => prev.slice(0, duration))
      setSelectedDay((prev) => Math.min(prev, duration - 1))
    } else {
      setItinerary((prev) => [...prev, ...createDays(duration - prev.length, prev.length)])
    }

    setSaveMessage(null)
  }

  const addDay = () => {
    if (itinerary.length >= MAX_DAYS) return
    const newIndex = itinerary.length
    setItinerary((prev) => [...prev, createDay(prev.length)])
    setDurationInput(String(newIndex + 1))
    setSelectedDay(newIndex)
    setSaveMessage(null)
  }

  const addActivity = (activity: Activity) => {
    setItinerary((prev) =>
      prev.map((day, index) =>
        index === selectedDay
          ? { ...day, activities: [...day.activities, activity] }
          : day
      )
    )
    setShowAddActivity(false)
    setSaveMessage(null)
  }

  const removeActivity = (dayIndex: number, activityId: string) => {
    setItinerary((prev) =>
      prev.map((day, index) =>
        index === dayIndex
          ? { ...day, activities: day.activities.filter((activity) => activity.id !== activityId) }
          : day
      )
    )
    setSaveMessage(null)
  }

  const calculateTotalCost = () => {
    return itinerary.reduce((total, day) => {
      return total + day.activities.reduce((dayTotal, activity) => dayTotal + activity.cost, 0)
    }, 0)
  }

  const calculateTotalDuration = () => {
    return itinerary.reduce((total, day) => {
      return total + day.activities.reduce((dayTotal, activity) => dayTotal + activity.duration, 0)
    }, 0)
  }

  const totalCost = calculateTotalCost()
  const totalActivities = itinerary.reduce((total, day) => total + day.activities.length, 0)
  const overBudget = tripDetails.budget > 0 && totalCost > tripDetails.budget

  const exportItinerary = () => {
    if (itinerary.length === 0) {
      setSaveMessage({ type: 'error', text: 'Add at least one day before exporting.' })
      return
    }

    const data = {
      title: tripDetails.title || 'My Jharkhand Itinerary',
      details: { ...tripDetails, duration: itinerary.length },
      itinerary,
      totalCost,
      totalDuration: calculateTotalDuration()
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'jharkhand-itinerary.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const saveItinerary = () => {
    if (itinerary.length === 0) {
      setSaveMessage({ type: 'error', text: 'Add at least one day before saving.' })
      return
    }

    const destinations = Array.from(
      new Set(
        itinerary.flatMap((day) => day.activities.map((activity) => activity.location).filter(Boolean))
      )
    )
    const id = makeId('itinerary')

    saveItineraryRecord({
      id,
      title: tripDetails.title.trim() || 'My Jharkhand Itinerary',
      description: `${itinerary.length}-day trip with ${totalActivities} planned activities.`,
      duration: itinerary.length,
      cost: totalCost,
      travelers: tripDetails.travelers,
      destinations,
      createdDate: new Date().toISOString(),
      data: { tripDetails: { ...tripDetails, duration: itinerary.length }, itinerary },
    })

    const saved = loadItineraries().some((item) => item.id === id)
    setSaveMessage(
      saved
        ? { type: 'success', text: 'Itinerary saved in this browser. See it under Saved Itineraries.' }
        : { type: 'error', text: 'Could not save. Your browser storage may be full or blocked.' }
    )
  }

  return (
    <div id="trip-planner" className="card p-8 mb-12">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <h2 className="text-2xl font-bold text-neutral-900">Trip Planner</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" onClick={saveItinerary}>
            <Save className="mr-2 h-4 w-4" />
            Save
          </Button>
          <Button variant="outline" onClick={exportItinerary}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => setShowAddActivity(true)} disabled={itinerary.length === 0}>
            <Plus className="mr-2 h-4 w-4" />
            Add Activity
          </Button>
        </div>
      </div>

      {saveMessage && (
        <p
          className={`text-sm rounded-lg p-3 mb-6 border ${
            saveMessage.type === 'success'
              ? 'text-green-700 bg-green-50 border-green-200'
              : 'text-red-700 bg-red-50 border-red-200'
          }`}
        >
          {saveMessage.text}
        </p>
      )}

      {/* Trip Details */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div>
          <label htmlFor="trip-title" className="block text-sm font-medium text-neutral-700 mb-2">Trip Title</label>
          <input
            id="trip-title"
            type="text"
            value={tripDetails.title}
            onChange={(e) => setTripDetails({...tripDetails, title: e.target.value})}
            placeholder="My Jharkhand Adventure"
            className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="trip-duration" className="block text-sm font-medium text-neutral-700 mb-2">Duration (Days)</label>
          <input
            id="trip-duration"
            type="number"
            min={MIN_DAYS}
            max={MAX_DAYS}
            value={durationInput}
            onChange={(e) => setDurationInput(e.target.value)}
            onBlur={(e) => applyDuration(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur()
            }}
            className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="trip-budget" className="block text-sm font-medium text-neutral-700 mb-2">Budget (₹)</label>
          <input
            id="trip-budget"
            type="number"
            min={0}
            value={tripDetails.budget}
            onChange={(e) => setTripDetails({...tripDetails, budget: Math.max(0, parseInt(e.target.value, 10) || 0)})}
            className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="trip-travelers" className="block text-sm font-medium text-neutral-700 mb-2">Travelers</label>
          <input
            id="trip-travelers"
            type="number"
            min={1}
            value={tripDetails.travelers}
            onChange={(e) => setTripDetails({...tripDetails, travelers: Math.max(1, parseInt(e.target.value, 10) || 1)})}
            className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Trip Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-neutral-50 rounded-lg mb-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-600">{itinerary.length}</div>
          <div className="text-sm text-neutral-600">Days Planned</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-600">₹{totalCost.toLocaleString()}</div>
          <div className="text-sm text-neutral-600">Total Cost</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-600">{calculateTotalDuration()}h</div>
          <div className="text-sm text-neutral-600">Total Duration</div>
        </div>
      </div>
      {tripDetails.budget > 0 && (
        <p className={`text-sm mb-8 ${overBudget ? 'text-red-600' : 'text-neutral-600'}`}>
          {overBudget
            ? `This plan is ₹${(totalCost - tripDetails.budget).toLocaleString()} over your budget of ₹${tripDetails.budget.toLocaleString()}.`
            : `₹${(tripDetails.budget - totalCost).toLocaleString()} left from your budget of ₹${tripDetails.budget.toLocaleString()}.`}
        </p>
      )}

      {/* Days Navigation */}
      <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-1">
        {itinerary.map((day, index) => (
          <button
            key={day.id}
            onClick={() => setSelectedDay(index)}
            className={`flex-shrink-0 px-4 py-2 rounded-full font-medium transition-colors ${
              selectedDay === index
                ? 'bg-primary-500 text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            Day {index + 1}
            {day.activities.length > 0 && (
              <span className={`ml-1 text-xs ${selectedDay === index ? 'text-white/80' : 'text-neutral-500'}`}>
                ({day.activities.length})
              </span>
            )}
          </button>
        ))}
        <Button
          variant="outline"
          size="sm"
          onClick={addDay}
          disabled={itinerary.length >= MAX_DAYS}
          className="flex-shrink-0"
        >
          <Plus className="h-4 w-4" />
          Add Day
        </Button>
      </div>

      {/* Selected Day Activities */}
      {itinerary.length > 0 && itinerary[selectedDay] && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-neutral-900">
              Day {selectedDay + 1}
              {itinerary[selectedDay].date && (
                <span className="ml-2 text-sm font-normal text-neutral-500">
                  {formatDayDate(itinerary[selectedDay].date)}
                </span>
              )}
            </h3>
            {itinerary[selectedDay].activities.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => setShowAddActivity(true)}>
                <Plus className="h-4 w-4" />
                Add Another Activity
              </Button>
            )}
          </div>

          <div className="space-y-3">
            {itinerary[selectedDay].activities.map((activity) => (
              <div key={activity.id} className="card p-4 flex items-center justify-between gap-3">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">{activity.name}</h4>
                    {activity.description && (
                      <p className="text-sm text-neutral-600">{activity.description}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-500 mt-1">
                      <span className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {activity.time} ({activity.duration}h)
                      </span>
                      <span className="flex items-center">
                        <DollarSign className="h-3 w-3 mr-1" />
                        ₹{activity.cost}
                      </span>
                      {activity.location && (
                        <span className="flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {activity.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeActivity(selectedDay, activity.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                  aria-label={`Remove ${activity.name}`}
                  title="Remove activity"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}

            {itinerary[selectedDay].activities.length === 0 && (
              <div className="text-center py-8 text-neutral-500">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-neutral-300" />
                <p>No activities planned for this day</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setShowAddActivity(true)}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Activity
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {itinerary.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="h-16 w-16 mx-auto mb-4 text-neutral-300" />
          <h3 className="text-lg font-semibold text-neutral-900 mb-2">Start Planning Your Trip</h3>
          <p className="text-neutral-600 mb-6">Add your first day to begin creating your itinerary</p>
          <Button onClick={addDay}>
            <Plus className="mr-2 h-4 w-4" />
            Add First Day
          </Button>
        </div>
      )}

      {/* Add Activity Modal */}
      {showAddActivity && (
        <AddActivityModal
          onAdd={addActivity}
          onClose={() => setShowAddActivity(false)}
          sampleActivities={sampleActivities}
          dayNumber={selectedDay + 1}
        />
      )}
    </div>
  )
}

type CustomActivity = Omit<Activity, 'id'>

function AddActivityModal({ onAdd, onClose, sampleActivities, dayNumber }: {
  onAdd: (activity: Activity) => void
  onClose: () => void
  sampleActivities: Activity[]
  dayNumber: number
}) {
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null)
  const [error, setError] = useState('')
  const [customActivity, setCustomActivity] = useState<CustomActivity>({
    name: '',
    type: 'destination',
    duration: 2,
    cost: 1000,
    location: '',
    description: '',
    time: '09:00'
  })

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const updateCustom = <K extends keyof CustomActivity>(field: K, value: CustomActivity[K]) => {
    setSelectedActivity(null)
    setError('')
    setCustomActivity((prev) => ({ ...prev, [field]: value }))
  }

  const handleAdd = () => {
    if (selectedActivity) {
      onAdd({ ...selectedActivity, id: makeId('activity') })
      return
    }

    const name = customActivity.name.trim()
    if (!name) {
      setError('Enter an activity name or pick a popular activity.')
      return
    }

    onAdd({
      ...customActivity,
      id: makeId('activity'),
      name,
      location: customActivity.location.trim(),
      description: customActivity.description.trim(),
      duration: customActivity.duration > 0 ? customActivity.duration : 1,
      cost: customActivity.cost >= 0 ? customActivity.cost : 0,
    })
  }

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Add activity to day ${dayNumber}`}
        className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-neutral-900">Add Activity — Day {dayNumber}</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {error && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3 mb-6">
              {error}
            </p>
          )}

          <div className="space-y-6">
            {/* Sample Activities */}
            <div>
              <h4 className="font-semibold text-neutral-900 mb-3">Popular Activities</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {sampleActivities.map((activity) => (
                  <button
                    key={activity.id}
                    type="button"
                    onClick={() => {
                      setSelectedActivity(activity)
                      setError('')
                    }}
                    className={`p-3 text-left rounded-lg border transition-colors ${
                      selectedActivity?.id === activity.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-neutral-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="font-medium text-neutral-900">{activity.name}</div>
                    <div className="text-sm text-neutral-600">{activity.description}</div>
                    <div className="text-xs text-neutral-500 mt-1">
                      {activity.duration}h • ₹{activity.cost} • {activity.location}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Activity */}
            <div>
              <h4 className="font-semibold text-neutral-900 mb-3">Or Create Custom Activity</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="activity-name" className="block text-sm font-medium text-neutral-700 mb-1">Activity Name</label>
                  <input
                    id="activity-name"
                    type="text"
                    value={customActivity.name}
                    onChange={(e) => updateCustom('name', e.target.value)}
                    className="w-full p-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter activity name"
                  />
                </div>
                <div>
                  <label htmlFor="activity-type" className="block text-sm font-medium text-neutral-700 mb-1">Type</label>
                  <select
                    id="activity-type"
                    value={customActivity.type}
                    onChange={(e) => updateCustom('type', e.target.value as Activity['type'])}
                    className="w-full p-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="destination">Destination</option>
                    <option value="activity">Activity</option>
                    <option value="accommodation">Accommodation</option>
                    <option value="meal">Meal</option>
                    <option value="transport">Transport</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="activity-duration" className="block text-sm font-medium text-neutral-700 mb-1">Duration (hours)</label>
                  <input
                    id="activity-duration"
                    type="number"
                    min={1}
                    value={customActivity.duration}
                    onChange={(e) => updateCustom('duration', parseInt(e.target.value, 10) || 0)}
                    className="w-full p-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label htmlFor="activity-cost" className="block text-sm font-medium text-neutral-700 mb-1">Cost (₹)</label>
                  <input
                    id="activity-cost"
                    type="number"
                    min={0}
                    value={customActivity.cost}
                    onChange={(e) => updateCustom('cost', parseInt(e.target.value, 10) || 0)}
                    className="w-full p-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label htmlFor="activity-location" className="block text-sm font-medium text-neutral-700 mb-1">Location</label>
                  <input
                    id="activity-location"
                    type="text"
                    value={customActivity.location}
                    onChange={(e) => updateCustom('location', e.target.value)}
                    className="w-full p-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter location"
                  />
                </div>
                <div>
                  <label htmlFor="activity-time" className="block text-sm font-medium text-neutral-700 mb-1">Time</label>
                  <input
                    id="activity-time"
                    type="time"
                    value={customActivity.time}
                    onChange={(e) => updateCustom('time', e.target.value)}
                    className="w-full p-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="activity-description" className="block text-sm font-medium text-neutral-700 mb-1">Description</label>
                <textarea
                  id="activity-description"
                  value={customActivity.description}
                  onChange={(e) => updateCustom('description', e.target.value)}
                  className="w-full p-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  rows={3}
                  placeholder="Describe the activity"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleAdd}>
              {selectedActivity ? 'Add Selected Activity' : 'Add Custom Activity'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
