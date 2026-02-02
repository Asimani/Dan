'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Property, supabase } from '@/lib/supabase'
import { Calendar, Users, DollarSign } from 'lucide-react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')

function PaymentForm({
  property,
  onPaymentSuccess,
}: {
  property: Property
  onPaymentSuccess: () => void
}) {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [checkInDate, setCheckInDate] = useState('')
  const [checkOutDate, setCheckOutDate] = useState('')
  const [guests, setGuests] = useState(1)

  const calculateTotal = () => {
    if (!checkInDate || !checkOutDate) return 0
    const days = Math.ceil(
      (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) /
        (1000 * 60 * 60 * 24)
    )
    return property.price * Math.max(days, 1)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setLoading(true)
    setError('')

    try {
      // Create booking first
      const bookingRes = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          property_id: property.id,
          booking_type: 'booking',
          check_in_date: checkInDate,
          check_out_date: checkOutDate,
          guests: parseInt(guests.toString()),
          total_price: calculateTotal(),
          message: 'New booking',
        }),
      })

      if (!bookingRes.ok) throw new Error('Failed to create booking')
      const { booking } = await bookingRes.json()

      // Create payment intent
      const paymentRes = await fetch('/api/payments/create-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId: booking.id,
          amount: calculateTotal(),
          propertyId: property.id,
        }),
      })

      if (!paymentRes.ok) throw new Error('Failed to create payment')
      const { clientSecret } = await paymentRes.json()

      // Confirm payment
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
        },
      })

      if (result.error) {
        setError(result.error.message || 'Payment failed')
      } else {
        onPaymentSuccess()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
        <p className="text-sm text-blue-800">
          Testing mode: Use card 4242 4242 4242 4242 with any future date
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Check-in Date</label>
          <Input
            type="date"
            value={checkInDate}
            onChange={(e) => setCheckInDate(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Check-out Date</label>
          <Input
            type="date"
            value={checkOutDate}
            onChange={(e) => setCheckOutDate(e.target.value)}
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Number of Guests</label>
        <Input
          type="number"
          min="1"
          value={guests}
          onChange={(e) => setGuests(parseInt(e.target.value))}
          required
        />
      </div>

      <div className="bg-muted p-4 rounded-lg">
        <div className="flex justify-between mb-2">
          <span className="text-muted-foreground">Price per night:</span>
          <span className="font-semibold">${property.price.toLocaleString()}</span>
        </div>
        {checkInDate && checkOutDate && (
          <>
            <div className="flex justify-between mb-2">
              <span className="text-muted-foreground">
                {Math.ceil(
                  (new Date(checkOutDate).getTime() -
                    new Date(checkInDate).getTime()) /
                    (1000 * 60 * 60 * 24)
                )}{' '}
                nights:
              </span>
              <span className="font-semibold">${calculateTotal().toLocaleString()}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between">
              <span className="font-bold">Total:</span>
              <span className="text-lg font-bold text-primary">
                ${calculateTotal().toLocaleString()}
              </span>
            </div>
          </>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Card Details</label>
        <div className="p-4 border border-input rounded-md bg-background">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded">
        {error}
      </div>}

      <Button
        type="submit"
        disabled={!stripe || loading}
        size="lg"
        className="w-full"
      >
        {loading ? 'Processing...' : `Pay $${calculateTotal().toLocaleString()}`}
      </Button>
    </form>
  )
}

export default function BookingPage() {
  const params = useParams()
  const propertyId = params.id as string
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)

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

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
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

  if (success) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">✓</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Your property booking and payment have been processed successfully.
            </p>
            <Button asChild>
              <a href="/properties">Continue Browsing</a>
            </Button>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Complete Your Booking</h1>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h2 className="text-xl font-bold mb-6">Payment Information</h2>
                <Elements stripe={stripePromise}>
                  <PaymentForm
                    property={property}
                    onPaymentSuccess={() => setSuccess(true)}
                  />
                </Elements>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-card p-6 rounded-lg border border-border h-fit">
              <h3 className="font-bold text-lg mb-4">Booking Summary</h3>
              <div className="mb-4 pb-4 border-b border-border">
                <p className="text-sm text-muted-foreground mb-2">Property</p>
                <p className="font-semibold">{property.title}</p>
                <p className="text-sm text-muted-foreground">{property.address}</p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-primary" />
                  <span className="text-muted-foreground">Select dates</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-primary" />
                  <span className="text-muted-foreground">Select guests</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={16} className="text-primary" />
                  <span className="text-muted-foreground">
                    ${property.price.toLocaleString()} per night
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
