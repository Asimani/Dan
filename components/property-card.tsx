'use client';

import { Property } from '@/lib/supabase'
import { Heart, MapPin, Bed, Bath, Maximize2 } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

interface PropertyCardProps {
  property: Property
  onFavorite?: (id: string) => void
  isFavorite?: boolean
}

export function PropertyCard({
  property,
  onFavorite,
  isFavorite,
}: PropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`}>
      <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
        <div className="relative h-48 bg-muted">
          {property.image_url ? (
            <Image
              src={property.image_url || "/placeholder.svg"}
              alt={property.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No image
            </div>
          )}
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
            {property.listing_type === 'rent' ? 'For Rent' : 'For Sale'}
          </div>
          {onFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault()
                onFavorite(property.id)
              }}
              className="absolute top-3 left-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100"
            >
              <Heart
                size={20}
                className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}
              />
            </button>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2 text-balance line-clamp-2">
            {property.title}
          </h3>
          <div className="flex items-center text-muted-foreground mb-3">
            <MapPin size={16} className="mr-1" />
            <span className="text-sm">{property.city}, {property.state}</span>
          </div>
          <div className="text-2xl font-bold mb-3 text-primary">
            ${property.price.toLocaleString()}
            {property.listing_type === 'rent' && <span className="text-sm font-normal text-muted-foreground">/mo</span>}
          </div>
          <div className="flex gap-4 text-sm text-muted-foreground">
            {property.bedrooms > 0 && (
              <div className="flex items-center">
                <Bed size={16} className="mr-1" />
                <span>{property.bedrooms} Bed</span>
              </div>
            )}
            {property.bathrooms > 0 && (
              <div className="flex items-center">
                <Bath size={16} className="mr-1" />
                <span>{property.bathrooms} Bath</span>
              </div>
            )}
            {property.square_feet > 0 && (
              <div className="flex items-center">
                <Maximize2 size={16} className="mr-1" />
                <span>{property.square_feet} sqft</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
