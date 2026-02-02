import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase credentials')
}

const supabase = createClient(supabaseUrl, supabaseKey)

export async function POST(request: NextRequest) {
  try {
    const adminKey = request.headers.get('x-admin-key')
    if (adminKey !== process.env.ADMIN_KEY) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // SQL for creating tables
    const sql = `
      -- Create users table
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        full_name TEXT,
        avatar_url TEXT,
        phone TEXT,
        bio TEXT,
        user_type TEXT DEFAULT 'buyer',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Create properties table
      CREATE TABLE IF NOT EXISTS properties (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        description TEXT,
        property_type TEXT NOT NULL,
        listing_type TEXT NOT NULL,
        price DECIMAL(15, 2) NOT NULL,
        bedrooms INT,
        bathrooms INT,
        square_feet INT,
        address TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT NOT NULL,
        zip_code TEXT NOT NULL,
        latitude DECIMAL(10, 8),
        longitude DECIMAL(11, 8),
        image_url TEXT,
        images JSONB,
        amenities JSONB,
        is_featured BOOLEAN DEFAULT FALSE,
        status TEXT DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Create bookings table
      CREATE TABLE IF NOT EXISTS bookings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        booking_type TEXT NOT NULL,
        check_in_date DATE,
        check_out_date DATE,
        guests INT,
        total_price DECIMAL(15, 2) NOT NULL,
        status TEXT DEFAULT 'pending',
        stripe_payment_id TEXT,
        message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Create favorites table
      CREATE TABLE IF NOT EXISTS favorites (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_id, property_id)
      );

      -- Create inquiries table
      CREATE TABLE IF NOT EXISTS inquiries (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        replied BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Create indexes
      CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);
      CREATE INDEX IF NOT EXISTS idx_properties_listing_type ON properties(listing_type);
      CREATE INDEX IF NOT EXISTS idx_properties_property_type ON properties(property_type);
      CREATE INDEX IF NOT EXISTS idx_properties_user_id ON properties(user_id);
      CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);
      CREATE INDEX IF NOT EXISTS idx_bookings_property_id ON bookings(property_id);
      CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
      CREATE INDEX IF NOT EXISTS idx_inquiries_property_id ON inquiries(property_id);
    `

    // Use rpc to execute SQL - this won't work with anon key, so we'll insert sample data instead
    // For production, you should use Supabase SQL Editor directly

    // Insert sample data
    const sampleUser = {
      email: 'demo@realestatehub.com',
      password_hash: 'demo_user',
      full_name: 'Demo User',
      user_type: 'seller',
    }

    const sampleProperties = [
      {
        title: 'Modern Downtown Apartment',
        description: 'Beautiful 2-bedroom apartment in the heart of downtown with stunning city views.',
        property_type: 'apartment',
        listing_type: 'rent',
        price: 2500,
        bedrooms: 2,
        bathrooms: 1,
        square_feet: 900,
        address: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zip_code: '10001',
        image_url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500',
        amenities: ['WiFi', 'Gym', 'Parking', 'Pool'],
        is_featured: true,
        status: 'active',
      },
      {
        title: 'Spacious Family Home',
        description: 'Large 4-bedroom house in a quiet suburban neighborhood, perfect for families.',
        property_type: 'house',
        listing_type: 'sale',
        price: 450000,
        bedrooms: 4,
        bathrooms: 2,
        square_feet: 2500,
        address: '456 Oak Avenue',
        city: 'Los Angeles',
        state: 'CA',
        zip_code: '90210',
        image_url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500',
        amenities: ['Backyard', 'Garage', 'Garden', 'Patio'],
        is_featured: true,
        status: 'active',
      },
      {
        title: 'Luxury Penthouse',
        description: 'Exclusive penthouse with panoramic views and premium finishes.',
        property_type: 'apartment',
        listing_type: 'sale',
        price: 1200000,
        bedrooms: 3,
        bathrooms: 2,
        square_feet: 2000,
        address: '789 Park Lane',
        city: 'Chicago',
        state: 'IL',
        zip_code: '60611',
        image_url: 'https://images.unsplash.com/photo-1512917774080-9b6ca007eae4?w=500',
        amenities: ['Concierge', 'Rooftop', 'Spa', 'Wine Bar'],
        is_featured: true,
        status: 'active',
      },
    ]

    return NextResponse.json({
      message: 'Database initialization instructions sent. Please run the SQL script in Supabase SQL Editor.',
      sql,
      sampleData: { user: sampleUser, properties: sampleProperties },
    })
  } catch (error) {
    console.error('DB init error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
