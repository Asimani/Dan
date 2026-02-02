'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Property, supabase } from '@/lib/supabase'
import { MapPin, Bed, Bath, Maximize2, Phone, Mail, Heart } from 'lucide-react'
import Link from 'next/link'

export default function PropertyDetailsPage() {
  const params = useParams()
  const propertyId = params.id as string
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    fetchProperty()
  }, [propertyId])

  const fetchProperty = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', propertyId)
        .single()

      if (error) {
        console.error('Error fetching property:', error)
      } else {
        setProperty(data)
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleToggleFavorite = async () => {
    if (!property) return

    try {
      if (isFavorite) {
        await supabase
          .from('favorites')
          .delete()
          .match({ property_id: property.id })
        setIsFavorite(false)
      } else {
        await supabase.from('favorites').insert([
          {
            property_id: property.id,
          },
        ])
        setIsFavorite(true)
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
    }
  }

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-muted-foreground">Loading property...</p>
        </main>
      </>
    )
  }

  if (!property) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-muted-foreground">Property not found</p>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Image Gallery */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-2">
              <div className="relative w-full h-96 bg-muted rounded-lg overflow-hidden">
                {property.image_url ? (
                  <img
                    src={property.image_url || "/placeholder.svg"}
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    No image available
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold">
                  {property.listing_type === 'rent' ? 'For Rent' : 'For Sale'}
                </div>
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-card p-6 rounded-lg border border-border h-fit">
              <div className="mb-6">
                <p className="text-4xl font-bold text-primary">
                  ${property.price.toLocaleString()}
                </p>
                {property.listing_type === 'rent' && (
                  <p className="text-muted-foreground">/month</p>
                )}
              </div>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-2">
                  <Bed size={20} className="text-primary" />
                  <span>{property.bedrooms} Bedrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath size={20} className="text-primary" />
                  <span>{property.bathrooms} Bathrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize2 size={20} className="text-primary" />
                  <span>{property.square_feet.toLocaleString()} sqft</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <Button
                  onClick={handleToggleFavorite}
                  variant={isFavorite ? 'default' : 'outline'}
                  className="w-full gap-2"
                >
                  <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
                  {isFavorite ? 'Saved' : 'Save Property'}
                </Button>
                <Button asChild className="w-full">
                  <Link href={`/booking/${property.id}`}>Book Now</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="bg-card p-6 rounded-lg border border-border mb-6">
                <h2 className="text-2xl font-bold mb-4">Property Details</h2>
                <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin size={20} className="mr-2" />
                  <span>
                    {property.address}, {property.city}, {property.state} {property.zip_code}
                  </span>
                </div>

                <h3 className="font-bold text-lg mb-2">Description</h3>
                <p className="text-muted-foreground mb-6 whitespace-pre-wrap">
                  {property.description || 'No description available'}
                </p>

                <h3 className="font-bold text-lg mb-2">Property Type</h3>
                <p className="text-muted-foreground mb-6 capitalize">{property.property_type}</p>

                {property.amenities && property.amenities.length > 0 && (
                  <>
                    <h3 className="font-bold text-lg mb-2">Amenities</h3>
                    <div className="grid md:grid-cols-2 gap-2 mb-6">
                      {property.amenities.map((amenity, index) => (
                        <div
                          key={index}
                          className="bg-primary/10 text-primary px-3 py-2 rounded text-sm"
                        >
                          {amenity}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-card p-6 rounded-lg border border-border h-fit">
              <h3 className="font-bold text-lg mb-4">Contact Agent</h3>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                />
                <textarea
                  placeholder="Your message"
                  rows={4}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                />
                <Button className="w-full" disabled>
                  Send Inquiry
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-border space-y-3">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone size={18} />
                  <span className="text-sm">Contact agent for details</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail size={18} />
                  <span className="text-sm">inquiry@realestatedhub.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
