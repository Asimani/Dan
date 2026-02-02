'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Header } from '@/components/header'
import { SearchFilters } from '@/components/search-filters'
import { PropertyCard } from '@/components/property-card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Property } from '@/lib/supabase'
import { ArrowRight, Building2, DollarSign, Users, AlertTriangle } from 'lucide-react'

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([])
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [isDemoData, setIsDemoData] = useState(false)
  const [dbError, setDbError] = useState(false) // Declare dbError variable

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
      
      if (data.isDemoData) {
        setIsDemoData(true)
        console.log('[v0] Using demo data - database not initialized')
      } else {
        setIsDemoData(false)
      }
      
      setFilteredProperties(data.properties || [])
      if (!filters) {
        setProperties(data.properties || [])
      }
    } catch (error) {
      console.error('Error fetching properties:', error)
      setDbError(true) // Set dbError to true on error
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

  const displayProperties = filteredProperties.length > 0 ? filteredProperties : properties

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Demo Data Banner */}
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

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-12 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
                Find Your Perfect Property
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
                Buy, sell, or rent properties with confidence. Explore millions of listings and connect with trusted agents.
              </p>
            </div>

            {/* Search Section */}
            <div className="max-w-4xl mx-auto mb-16">
              <SearchFilters onSearch={handleSearch} />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-card/50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Why Choose RealEstateHub?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Building2 className="text-primary" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Wide Selection</h3>
                <p className="text-muted-foreground">
                  Browse thousands of properties across different types and locations.
                </p>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <DollarSign className="text-primary" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Secure Payments</h3>
                <p className="text-muted-foreground">
                  Safe and secure payment processing with Stripe integration.
                </p>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-primary" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Expert Support</h3>
                <p className="text-muted-foreground">
                  Connect with experienced agents ready to help you find the perfect home.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Properties */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">Featured Properties</h2>
            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading properties...</p>
              </div>
            ) : displayProperties.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No properties found matching your criteria.</p>
                <Button asChild>
                  <Link href="/properties">View All Properties</Link>
                </Button>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  {displayProperties.slice(0, 3).map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
                {displayProperties.length > 3 && (
                  <div className="text-center">
                    <Button asChild size="lg" className="gap-2">
                      <Link href="/properties">
                        View All Properties
                        <ArrowRight size={20} />
                      </Link>
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
