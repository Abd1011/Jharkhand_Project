'use client'

import { useEffect, useState } from 'react'
import { 
  BarChart3, 
  Users, 
  MapPin, 
  FileText, 
  Settings, 
  Eye, 
  Edit, 
  Trash2, 
  Plus,
  Search,
  Filter,
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  UserCheck,
  LogOut,
  Mail
} from 'lucide-react'
import { Button } from '@/components/ui/Button'

const stats = [
  { title: 'Total Visitors', value: '12,450', change: '+12%', icon: Users, color: 'text-blue-600' },
  { title: 'Bookings', value: '1,234', change: '+8%', icon: Calendar, color: 'text-green-600' },
  { title: 'Revenue', value: '₹2.4M', change: '+15%', icon: DollarSign, color: 'text-purple-600' },
  { title: 'Destinations', value: '45', change: '+3', icon: MapPin, color: 'text-orange-600' }
]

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

const recentPosts = [
  { id: 'P001', title: 'Hidden Waterfalls of Jharkhand', author: 'Priya Sharma', date: '2024-03-15', views: 1250, status: 'Published' },
  { id: 'P002', title: 'Tribal Art and Culture', author: 'Rajesh Kumar', date: '2024-03-12', views: 980, status: 'Published' },
  { id: 'P003', title: 'Wildlife Photography Guide', author: 'Amit Singh', date: '2024-03-10', views: 1450, status: 'Draft' }
]

const recentArtisans = [
  { id: 'A001', name: 'Rajesh Soren', craft: 'Wood Carving', location: 'Ranchi', status: 'Verified', joined: '2024-02-15' },
  { id: 'A002', name: 'Priya Devi', craft: 'Handloom Weaving', location: 'Hazaribagh', status: 'Pending', joined: '2024-03-01' },
  { id: 'A003', name: 'Amit Kumar', craft: 'Metal Work', location: 'Jamshedpur', status: 'Verified', joined: '2024-01-20' }
]

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [bookings, setBookings] = useState<Booking[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [loadingData, setLoadingData] = useState(true)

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
      } catch {
        // Keep empty lists when the request fails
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

  const liveStats = stats.map((stat) =>
    stat.title === 'Bookings'
      ? { ...stat, value: String(bookings.length), change: `${messages.length} messages` }
      : stat
  )

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'bookings', name: 'Bookings', icon: Calendar },
    { id: 'messages', name: 'Messages', icon: Mail },
    { id: 'content', name: 'Content', icon: FileText },
    { id: 'artisans', name: 'Artisans', icon: Users },
    { id: 'destinations', name: 'Destinations', icon: MapPin },
    { id: 'settings', name: 'Settings', icon: Settings }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Admin Dashboard</h1>
          <p className="text-neutral-600">Manage your Jharkhand tourism platform</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Log out
          </Button>
        </div>
      </div>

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
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {liveStats.map((stat, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                    <p className="text-sm text-green-600 flex items-center">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full bg-neutral-100 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Bookings */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-neutral-900">Recent Bookings</h3>
                <Button variant="outline" size="sm">View All</Button>
              </div>
              <div className="space-y-3">
                {loadingData ? (
                  <p className="text-sm text-neutral-500">Loading bookings...</p>
                ) : bookings.length === 0 ? (
                  <p className="text-sm text-neutral-500">No bookings yet.</p>
                ) : (
                  bookings.slice(0, 4).map((booking) => (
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

            {/* Recent Posts */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-neutral-900">Recent Posts</h3>
                <Button variant="outline" size="sm">View All</Button>
              </div>
              <div className="space-y-3">
                {recentPosts.map((post) => (
                  <div key={post.id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                    <div>
                      <p className="font-medium text-neutral-900">{post.title}</p>
                      <p className="text-sm text-neutral-600">by {post.author}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-neutral-600">{post.views} views</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        post.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {post.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bookings Tab */}
      {activeTab === 'bookings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-neutral-900">All Bookings</h2>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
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
                  ) : bookings.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-4 text-sm text-neutral-500">No bookings yet.</td>
                    </tr>
                  ) : (
                    bookings.map((booking) => (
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
          <h2 className="text-xl font-semibold text-neutral-900">Messages</h2>

          {loadingData ? (
            <p className="text-sm text-neutral-500">Loading messages...</p>
          ) : messages.length === 0 ? (
            <p className="text-sm text-neutral-500">No messages yet.</p>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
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

      {/* Content Tab */}
      {activeTab === 'content' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-neutral-900">Content Management</h2>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create New Post
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <div key={post.id} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-neutral-900 line-clamp-2">{post.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    post.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {post.status}
                  </span>
                </div>
                <p className="text-sm text-neutral-600 mb-4">by {post.author}</p>
                <div className="flex items-center justify-between text-sm text-neutral-500 mb-4">
                  <span>{post.views} views</span>
                  <span>{post.date}</span>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Eye className="mr-1 h-3 w-3" />
                    View
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="mr-1 h-3 w-3" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Artisans Tab */}
      {activeTab === 'artisans' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-neutral-900">Artisan Management</h2>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add New Artisan
            </Button>
          </div>

          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Craft</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Joined</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {recentArtisans.map((artisan) => (
                    <tr key={artisan.id} className="hover:bg-neutral-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-neutral-900">{artisan.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600">{artisan.craft}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600">{artisan.location}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          artisan.status === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {artisan.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600">{artisan.joined}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button className="text-primary-600 hover:text-primary-900">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="text-neutral-600 hover:text-neutral-900">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="text-green-600 hover:text-green-900">
                            <UserCheck className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Destinations Tab */}
      {activeTab === 'destinations' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-neutral-900">Destination Management</h2>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add New Destination
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Netarhat', category: 'Hill Station', status: 'Active', visitors: 1250 },
              { name: 'Betalghat', category: 'Waterfall', status: 'Active', visitors: 890 },
              { name: 'Hazaribagh', category: 'Wildlife', status: 'Active', visitors: 1560 },
              { name: 'Deoghar', category: 'Temple', status: 'Active', visitors: 2100 }
            ].map((destination, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-neutral-900">{destination.name}</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">
                    {destination.status}
                  </span>
                </div>
                <p className="text-sm text-neutral-600 mb-4">{destination.category}</p>
                <div className="flex items-center justify-between text-sm text-neutral-500 mb-4">
                  <span>{destination.visitors} visitors</span>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Eye className="mr-1 h-3 w-3" />
                    View
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="mr-1 h-3 w-3" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-neutral-900">Settings</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-neutral-900 mb-4">General Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Site Name</label>
                  <input
                    type="text"
                    defaultValue="Jharkhand Tourism"
                    className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Site Description</label>
                  <textarea
                    rows={3}
                    defaultValue="Discover the pristine beauty of Jharkhand through sustainable eco-tourism"
                    className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Contact Email</label>
                  <input
                    type="email"
                    defaultValue="info@jharkhandtourism.com"
                    className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-neutral-900 mb-4">SEO Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Meta Title</label>
                  <input
                    type="text"
                    defaultValue="Jharkhand Tourism - Discover Nature, Culture & Heritage"
                    className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Meta Description</label>
                  <textarea
                    rows={3}
                    defaultValue="Explore Jharkhand's pristine natural beauty, rich tribal culture, and authentic experiences"
                    className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Keywords</label>
                  <input
                    type="text"
                    defaultValue="Jharkhand tourism, eco-tourism, tribal culture, natural sites"
                    className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <Button variant="outline">Cancel</Button>
            <Button>Save Changes</Button>
          </div>
        </div>
      )}
    </div>
  )
}
