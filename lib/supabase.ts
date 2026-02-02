import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

export type Property = {
  id: string
  user_id: string
  title: string
  description: string
  property_type: 'house' | 'apartment' | 'commercial' | 'land'
  listing_type: 'sale' | 'rent'
  price: number
  bedrooms: number
  bathrooms: number
  square_feet: number
  address: string
  city: string
  state: string
  zip_code: string
  latitude: number
  longitude: number
  image_url: string
  images: string[]
  amenities: string[]
  is_featured: boolean
  status: 'active' | 'sold' | 'rented'
  created_at: string
  updated_at: string
}

export type Booking = {
  id: string
  property_id: string
  user_id: string
  booking_type: 'viewing' | 'booking'
  check_in_date: string
  check_out_date: string
  guests: number
  total_price: number
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  stripe_payment_id: string
  message: string
  created_at: string
  updated_at: string
}

export type User = {
  id: string
  email: string
  full_name: string
  avatar_url: string
  phone: string
  bio: string
  user_type: 'buyer' | 'seller' | 'agent'
  created_at: string
  updated_at: string
}
