'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Property, Booking, supabase } from '@/lib/supabase'
import { BarChart3, DollarSign, HomeIcon, Calendar, Users } from 'lucide-react'

export default function AdminDashboard() {
  const [properties, setProperties] = useState<Property[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [stats, setStats] = useState({
    totalProperties: 0,
    totalBookings: 0,
    totalRevenue: 0,
    activeListings: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)

      // Fetch properties
      const { data: propertiesData, error: propertiesError } = await supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false })

      if (!propertiesError) {
        setProperties(propertiesData || [])
      }

      // Fetch bookings
      const { data: bookingsData, error: bookingsError } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false })

      if (!bookingsError) {
        setBookings(bookingsData || [])
      }

      // Calculate stats
      if (propertiesData && bookingsData) {
        const activeCount = propertiesData.filter(
          (p) => p.status === 'active'
        ).length
        const revenue = bookingsData
          .filter((b) => b.status === 'completed')
          .reduce((sum, b) => sum + (b.total_price || 0), 0)

        setStats({
          totalProperties: propertiesData.length,
          totalBookings: bookingsData.length,
          totalRevenue: revenue,
          activeListings: activeCount,
        })
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
            <Button asChild>
              <Link href="/admin/add-property">+ Add Property</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Properties</p>
                  <p className="text-3xl font-bold mt-2">{stats.totalProperties}</p>
                </div>
                <HomeIcon className="text-primary" size={32} />
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Active Listings</p>
                  <p className="text-3xl font-bold mt-2">{stats.activeListings}</p>
                </div>
                <BarChart3 className="text-accent" size={32} />
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Bookings</p>
                  <p className="text-3xl font-bold mt-2">{stats.totalBookings}</p>
                </div>
                <Calendar className="text-primary" size={32} />
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Revenue</p>
                  <p className="text-3xl font-bold mt-2">
                    ${(stats.totalRevenue / 1000).toFixed(1)}K
                  </p>
                </div>
                <DollarSign className="text-green-600" size={32} />
              </div>
            </div>
          </div>

          {/* Properties Table */}
          <div className="bg-card rounded-lg border border-border mb-8">
            <div className="p-6 border-b border-border">
              <h2 className="text-2xl font-bold">Recent Properties</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left p-4">Title</th>
                    <th className="text-left p-4">City</th>
                    <th className="text-left p-4">Type</th>
                    <th className="text-left p-4">Price</th>
                    <th className="text-left p-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="p-4 text-center text-muted-foreground">
                        Loading...
                      </td>
                    </tr>
                  ) : properties.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-4 text-center text-muted-foreground">
                        No properties yet
                      </td>
                    </tr>
                  ) : (
                    properties.slice(0, 10).map((property) => (
                      <tr key={property.id} className="border-b border-border hover:bg-muted/50">
                        <td className="p-4 font-medium">{property.title}</td>
                        <td className="p-4">{property.city}</td>
                        <td className="p-4 capitalize">{property.property_type}</td>
                        <td className="p-4">${property.price.toLocaleString()}</td>
                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              property.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {property.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="bg-card rounded-lg border border-border">
            <div className="p-6 border-b border-border">
              <h2 className="text-2xl font-bold">Recent Bookings</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left p-4">Booking ID</th>
                    <th className="text-left p-4">Check-in</th>
                    <th className="text-left p-4">Check-out</th>
                    <th className="text-left p-4">Total</th>
                    <th className="text-left p-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-4 text-center text-muted-foreground">
                        No bookings yet
                      </td>
                    </tr>
                  ) : (
                    bookings.slice(0, 10).map((booking) => (
                      <tr key={booking.id} className="border-b border-border hover:bg-muted/50">
                        <td className="p-4 font-mono text-xs">{booking.id.slice(0, 8)}...</td>
                        <td className="p-4">{booking.check_in_date}</td>
                        <td className="p-4">{booking.check_out_date}</td>
                        <td className="p-4">${booking.total_price.toLocaleString()}</td>
                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              booking.status === 'completed'
                                ? 'bg-green-100 text-green-800'
                                : booking.status === 'pending'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
