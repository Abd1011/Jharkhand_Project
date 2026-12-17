'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  BarChart3,
  Calendar,
  Download,
  LogOut,
  Mail,
  MapPin,
  Search,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { destinations } from '@/lib/data/destinations'

type Booking = {
  id: string
  created_at: string
  first_name: string
  last_name: string
  email: string
  phone: string
  nationality: string
  package: string
  accommodation: string | null
  start_date: string
  end_date: string
  group_size: number
  special_requirements: string | null
  status: string
}

type Message = {
  id: string
  created_at: string
  name: string
  email: string
  phone: string | null
  inquiry_type: string
  subject: string
  message: string
  travel_dates: string | null
  group_size: string | null
  budget: string | null
  preferred_contact: string | null
  status: string
}

function toCsvValue(value: unknown): string {
  const text = value === null || value === undefined ? '' : String(value)
  return `"${text.replace(/"/g, '""')}"`
}

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [bookings, setBookings] = useState<Booking[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const [bookingsRes, messagesRes] = await Promise.all([
          fetch('/api/admin/bookings/'),
          fetch('/api/admin/messages/'),
        ])
        const bookingsData = bookingsRes.ok ? await bookingsRes.json() : { bookings: [] }
        const messagesData = messagesRes.ok ? await messagesRes.json() : { messages: [] }
        if (!active) return
        setBookings(Array.isArray(bookingsData.bookings) ? bookingsData.bookings : [])
        setMessages(Array.isArray(messagesData.messages) ? messagesData.messages : [])
        if (!bookingsRes.ok || !messagesRes.ok) {
          setLoadError('Could not load some data. Refresh the page to try again.')
        }
      } catch {
        if (active) setLoadError('Could not load data. Refresh the page to try again.')
      } finally {
        if (active) setLoadingData(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [])

  const handleLogout = async () => {
    await fetch('/api/admin/logout/', { method: 'POST' })
    window.location.reload()
  }

  const query = searchQuery.trim().toLowerCase()

  const filteredBookings = useMemo(
    () =>
      bookings.filter((booking) =>
        [
          `${booking.first_name} ${booking.last_name}`,
          booking.email,
          booking.phone,
          booking.package,
        ].some((value) => value.toLowerCase().includes(query))
      ),
    [bookings, query]
  )

  const filteredMessages = useMemo(
    () =>
      messages.filter((message) =>
        [message.name, message.email, message.subject, message.message].some((value) =>
          value.toLowerCase().includes(query)
        )
      ),
    [messages, query]
  )

  const newBookings = bookings.filter((booking) => booking.status === 'new').length

  const stats = [
    { title: 'Total Bookings', value: String(bookings.length), icon: Calendar, color: 'text-green-600' },
    { title: 'New Bookings', value: String(newBookings), icon: BarChart3, color: 'text-yellow-600' },
    { title: 'Messages', value: String(messages.length), icon: Mail, color: 'text-blue-600' },
    { title: 'Destinations', value: String(destinations.length), icon: MapPin, color: 'text-orange-600' },
  ]

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'bookings', name: 'Bookings', icon: Calendar },
    { id: 'messages', name: 'Messages', icon: Mail },
  ]

  const exportBookings = () => {
    const headers = [
      'ID',
      'Created',
      'First Name',
      'Last Name',
      'Email',
      'Phone',
      'Nationality',
      'Package',
      'Accommodation',
      'Start Date',
      'End Date',
      'Group Size',
      'Special Requirements',
      'Status',
    ]
    const rows = filteredBookings.map((booking) => [
      booking.id,
      booking.created_at,
      booking.first_name,
      booking.last_name,
      booking.email,
      booking.phone,
      booking.nationality,
      booking.package,
      booking.accommodation,
      booking.start_date,
      booking.end_date,
      booking.group_size,
      booking.special_requirements,
      booking.status,
    ])
    const csv = [headers, ...rows].map((row) => row.map(toCsvValue).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'bookings.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Admin Dashboard</h1>
          <p className="text-neutral-600">View bookings and messages sent from the site</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bookings or messages"
              className="w-72 pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Log out
          </Button>
        </div>
      </div>

      {loadError && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
          {loadError}
        </p>
      )}

      {/* Navigation Tabs */}
      <div className="border-b border-neutral-200">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.title} className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full bg-neutral-100 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Bookings */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-neutral-900">Recent Bookings</h3>
                <Button variant="outline" size="sm" onClick={() => setActiveTab('bookings')}>
                  View All
                </Button>
              </div>
              <div className="space-y-3">
                {loadingData ? (
                  <p className="text-sm text-neutral-500">Loading bookings...</p>
                ) : filteredBookings.length === 0 ? (
                  <p className="text-sm text-neutral-500">No bookings yet.</p>
                ) : (
                  filteredBookings.slice(0, 4).map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                      <div>
                        <p className="font-medium text-neutral-900">{booking.first_name} {booking.last_name}</p>
                        <p className="text-sm text-neutral-600">{booking.package}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-neutral-900">{booking.group_size} people</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          booking.status === 'new' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Recent Messages */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-neutral-900">Recent Messages</h3>
                <Button variant="outline" size="sm" onClick={() => setActiveTab('messages')}>
                  View All
                </Button>
              </div>
              <div className="space-y-3">
                {loadingData ? (
                  <p className="text-sm text-neutral-500">Loading messages...</p>
                ) : filteredMessages.length === 0 ? (
                  <p className="text-sm text-neutral-500">No messages yet.</p>
                ) : (
                  filteredMessages.slice(0, 3).map((message) => (
                    <div key={message.id} className="p-3 bg-neutral-50 rounded-lg">
                      <p className="font-medium text-neutral-900">{message.subject}</p>
                      <p className="text-sm text-neutral-600">{message.name} · {message.email}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bookings Tab */}
      {activeTab === 'bookings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-neutral-900">
              All Bookings ({filteredBookings.length})
            </h2>
            <Button variant="outline" size="sm" onClick={exportBookings} disabled={filteredBookings.length === 0}>
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>

          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Booking ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Package</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Travel Dates</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Travellers</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Contact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {loadingData ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-4 text-sm text-neutral-500">Loading bookings...</td>
                    </tr>
                  ) : filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-4 text-sm text-neutral-500">No bookings found.</td>
                    </tr>
                  ) : (
                    filteredBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-neutral-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-neutral-900">{booking.id.slice(0, 8).toUpperCase()}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">{booking.first_name} {booking.last_name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600">{booking.package}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600">{booking.start_date} to {booking.end_date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">{booking.group_size}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            booking.status === 'new' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600">
                          <div>{booking.email}</div>
                          <div className="text-xs text-neutral-500">{booking.phone}</div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Messages Tab */}
      {activeTab === 'messages' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-neutral-900">
            Messages ({filteredMessages.length})
          </h2>

          {loadingData ? (
            <p className="text-sm text-neutral-500">Loading messages...</p>
          ) : filteredMessages.length === 0 ? (
            <p className="text-sm text-neutral-500">No messages found.</p>
          ) : (
            <div className="space-y-4">
              {filteredMessages.map((message) => (
                <div key={message.id} className="card p-6">
                  <div className="flex items-start justify-between mb-2 gap-4">
                    <div>
                      <h3 className="font-semibold text-neutral-900">{message.subject}</h3>
                      <p className="text-sm text-neutral-600">
                        {message.name} · {message.email}{message.phone ? ` · ${message.phone}` : ''}
                      </p>
                    </div>
                    <span className="text-xs text-neutral-500 whitespace-nowrap">
                      {new Date(message.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-700 whitespace-pre-wrap">{message.message}</p>
                  <p className="text-xs text-neutral-500 mt-3">
                    Type: {message.inquiry_type}
                    {message.preferred_contact ? ` · Prefers: ${message.preferred_contact}` : ''}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
