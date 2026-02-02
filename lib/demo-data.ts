import { Property } from './supabase'

export const DEMO_PROPERTIES: Property[] = [
  {
    id: '1',
    user_id: 'demo-user-1',
    title: 'Modern Downtown Apartment',
    description: 'Stunning 2-bedroom apartment in the heart of downtown with city views and premium amenities.',
    property_type: 'apartment',
    listing_type: 'rent',
    price: 2500,
    bedrooms: 2,
    bathrooms: 2,
    square_feet: 1200,
    address: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zip_code: '10001',
    latitude: 40.7128,
    longitude: -74.006,
    image_url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      'https://images.unsplash.com/photo-1565183938294-7563f3ff68c5?w=800&q=80',
    ],
    amenities: ['WiFi', 'Gym', 'Parking', 'Doorman'],
    is_featured: true,
    status: 'active',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    user_id: 'demo-user-2',
    title: 'Luxury Penthouse with Ocean View',
    description: 'Exquisite 4-bedroom penthouse with panoramic ocean views, private terrace, and high-end finishes.',
    property_type: 'apartment',
    listing_type: 'sale',
    price: 3500000,
    bedrooms: 4,
    bathrooms: 3,
    square_feet: 3500,
    address: '456 Ocean Boulevard',
    city: 'Los Angeles',
    state: 'CA',
    zip_code: '90001',
    latitude: 34.0522,
    longitude: -118.2437,
    image_url: 'https://images.unsplash.com/photo-1512917774080-9991f1694cc7?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1694cc7?w=800&q=80',
      'https://images.unsplash.com/photo-1468824357382-a7658c71cb1f?w=800&q=80',
    ],
    amenities: ['Ocean View', 'Private Pool', 'Home Theater', 'Wine Cellar'],
    is_featured: true,
    status: 'active',
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    user_id: 'demo-user-3',
    title: 'Cozy Suburban Family Home',
    description: 'Beautiful 3-bedroom house perfect for families, with large backyard and modern kitchen.',
    property_type: 'house',
    listing_type: 'sale',
    price: 450000,
    bedrooms: 3,
    bathrooms: 2,
    square_feet: 2200,
    address: '789 Oak Lane',
    city: 'Chicago',
    state: 'IL',
    zip_code: '60601',
    latitude: 41.8781,
    longitude: -87.6298,
    image_url: 'https://images.unsplash.com/photo-1570129477492-45201003074e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1570129477492-45201003074e?w=800&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    ],
    amenities: ['Backyard', 'Garage', 'Modern Kitchen', 'Fireplace'],
    is_featured: true,
    status: 'active',
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    user_id: 'demo-user-4',
    title: 'Studio Near Tech Park',
    description: 'Compact studio apartment perfect for young professionals, close to tech companies.',
    property_type: 'apartment',
    listing_type: 'rent',
    price: 1800,
    bedrooms: 0,
    bathrooms: 1,
    square_feet: 450,
    address: '321 Tech Avenue',
    city: 'San Francisco',
    state: 'CA',
    zip_code: '94102',
    latitude: 37.7749,
    longitude: -122.4194,
    image_url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    ],
    amenities: ['WiFi', 'Furnished', 'Parking Available'],
    is_featured: false,
    status: 'active',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    user_id: 'demo-user-5',
    title: 'Garden Apartment in Historic District',
    description: 'Charming 2-bedroom apartment with garden access in a historic neighborhood.',
    property_type: 'apartment',
    listing_type: 'rent',
    price: 2100,
    bedrooms: 2,
    bathrooms: 1,
    square_feet: 950,
    address: '654 Historic Street',
    city: 'Boston',
    state: 'MA',
    zip_code: '02101',
    latitude: 42.3601,
    longitude: -71.0589,
    image_url: 'https://images.unsplash.com/photo-1485480488665-ea206286944c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1485480488665-ea206286944c?w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    ],
    amenities: ['Garden', 'Hardwood Floors', 'High Ceilings'],
    is_featured: false,
    status: 'active',
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    user_id: 'demo-user-6',
    title: 'Executive Townhouse',
    description: 'Sophisticated 3-level townhouse with modern design and premium location.',
    property_type: 'house',
    listing_type: 'sale',
    price: 850000,
    bedrooms: 3,
    bathrooms: 3,
    square_feet: 2800,
    address: '999 Executive Plaza',
    city: 'Miami',
    state: 'FL',
    zip_code: '33101',
    latitude: 25.7617,
    longitude: -80.1918,
    image_url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1694cc7?w=800&q=80',
    ],
    amenities: ['Rooftop Terrace', 'Smart Home', 'Security System', 'Concierge'],
    is_featured: false,
    status: 'active',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export function getFilteredDemoProperties(filters?: {
  city?: string
  listingType?: string
  propertyType?: string
  minPrice?: string
  maxPrice?: string
}): Property[] {
  let filtered = [...DEMO_PROPERTIES]

  if (filters?.city) {
    filtered = filtered.filter((p) =>
      p.city.toLowerCase().includes(filters.city!.toLowerCase())
    )
  }

  if (filters?.listingType) {
    filtered = filtered.filter((p) => p.listing_type === filters.listingType)
  }

  if (filters?.propertyType) {
    filtered = filtered.filter((p) => p.property_type === filters.propertyType)
  }

  if (filters?.minPrice) {
    const minPrice = Number(filters.minPrice)
    filtered = filtered.filter((p) => p.price >= minPrice)
  }

  if (filters?.maxPrice) {
    const maxPrice = Number(filters.maxPrice)
    filtered = filtered.filter((p) => p.price <= maxPrice)
  }

  return filtered
}
