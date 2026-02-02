import { supabase } from '@/lib/supabase'
import { getFilteredDemoProperties } from '@/lib/demo-data'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const city = searchParams.get('city')
    const listingType = searchParams.get('listingType')
    const propertyType = searchParams.get('propertyType')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')

    // If Supabase is not configured, use demo data
    if (!supabase) {
      console.log('[v0] Supabase not configured, using demo data')
      const demoProperties = getFilteredDemoProperties({
        city: city || undefined,
        listingType: listingType || undefined,
        propertyType: propertyType || undefined,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
      })
      return NextResponse.json({
        properties: demoProperties,
        isDemoData: true,
      })
    }

    let query = supabase.from('properties').select('*').eq('status', 'active')

    if (city) {
      query = query.ilike('city', `%${city}%`)
    }
    if (listingType) {
      query = query.eq('listing_type', listingType)
    }
    if (propertyType) {
      query = query.eq('property_type', propertyType)
    }
    if (minPrice) {
      query = query.gte('price', Number(minPrice))
    }
    if (maxPrice) {
      query = query.lte('price', Number(maxPrice))
    }

    const { data, error } = await query.order('created_at', {
      ascending: false,
    })

    if (error) {
      console.log('[v0] Database error, using demo data:', error.message)
      // If table doesn't exist, use demo data instead
      if (error.message.includes('Could not find the table')) {
        const demoProperties = getFilteredDemoProperties({
          city: city || undefined,
          listingType: listingType || undefined,
          propertyType: propertyType || undefined,
          minPrice: minPrice || undefined,
          maxPrice: maxPrice || undefined,
        })
        return NextResponse.json({
          properties: demoProperties,
          isDemoData: true,
        })
      }
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ properties: data || [], isDemoData: false })
  } catch (error) {
    console.error('Fetch properties error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const authHeader = request.headers.get('authorization')

    if (!authHeader) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const token = authHeader.replace('Bearer ', '')
    const { data: authData } = await supabase.auth.getUser(token)

    if (!authData.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { data, error } = await supabase
      .from('properties')
      .insert([
        {
          ...body,
          user_id: authData.user.id,
        },
      ])
      .select()

    if (error) {
      console.error('Insert error:', error)
      if (error.message.includes('Could not find the table')) {
        return NextResponse.json(
          { error: 'Database not initialized. Please run the setup guide.', dbError: true },
          { status: 400 }
        )
      }
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ property: data[0] }, { status: 201 })
  } catch (error) {
    console.error('Create property error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
