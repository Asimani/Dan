'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Header } from '@/components/header'
import { SearchFilters } from '@/components/search-filters'
import { PropertyCard } from '@/components/property-card'
import { Button } from '@/components/ui/button'
import { Property } from '@/lib/supabase'

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [isDemoData, setIsDemoData] = useState(false)

  useEffect(() => {
    fetchProperties()
  }, [])

  const fetchProperties = async (filters?: {
    city: string
    listingType: string
    propertyType: string
    minPrice: string
    maxPrice: string
  }) => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filters?.city) params.append('city', filters.city)
      if (filters?.listingType) params.append('listingType', filters.listingType)
      if (filters?.propertyType) params.append('propertyType', filters.propertyType)
      if (filters?.minPrice) params.append('minPrice', filters.minPrice)
      if (filters?.maxPrice) params.append('maxPrice', filters.maxPrice)

      const response = await fetch(`/api/properties?${params}`)
      const data = await response.json()
      setProperties(data.properties || [])
      if (data.isDemoData) {
        setIsDemoData(true)
      } else {
        setIsDemoData(false)
      }
    } catch (error) {
      console.error('Error fetching properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (filters: {
    city: string
    listingType: string
    propertyType: string
    minPrice: string
    maxPrice: string
  }) => {
    fetchProperties(filters)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {isDemoData && (
          <div className="bg-accent/10 border-b border-accent/20">
            <div className="max-w-7xl mx-auto px-4 py-3">
              <div className="flex items-center justify-between gap-4 text-sm">
                <div className="text-muted-foreground">
                  <strong>Demo Mode:</strong> Viewing sample properties. To add your own listings,{' '}
                  <Link href="/setup" className="text-accent hover:underline font-semibold">
                    complete database setup
                  </Link>
                  .
                </div>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/setup">Setup Guide</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Browse Properties</h1>
            <p className="text-muted-foreground">
              {properties.length} properties available
            </p>
          </div>

          <div className="mb-8">
            <SearchFilters onSearch={handleSearch} />
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading properties...</p>
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No properties found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
