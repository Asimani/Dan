import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Search, Calendar, CreditCard, CheckCircle } from 'lucide-react'

export default function HowItWorksPage() {
  const steps = [
    {
      icon: Search,
      title: 'Browse Properties',
      description: 'Search through thousands of properties using our advanced filters. Find by location, price, property type, and more.',
    },
    {
      icon: Calendar,
      title: 'Select Dates & Details',
      description: 'Choose your check-in and check-out dates, number of guests, and review the property details.',
    },
    {
      icon: CreditCard,
      title: 'Secure Payment',
      description: 'Complete your booking with secure Stripe payment processing. Your information is always protected.',
    },
    {
      icon: CheckCircle,
      title: 'Booking Confirmed',
      description: 'Get instant confirmation and details. Connect with the property owner or agent for further information.',
    },
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Getting started with RealEstateHub is simple. Follow these easy steps to find your perfect property.
            </p>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={index} className="text-center">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="text-primary" size={32} />
                    </div>
                    <div className="bg-card p-6 rounded-lg border border-border min-h-[200px] flex flex-col justify-center">
                      <h3 className="font-bold text-lg mb-2">
                        <span className="text-primary mr-2">{index + 1}.</span>
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">{step.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* For Sellers Section */}
        <section className="bg-card/50 py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">For Property Owners & Agents</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">List Your Property</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <span className="text-muted-foreground">Create an account as a seller or agent</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <span className="text-muted-foreground">Add property details and photos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <span className="text-muted-foreground">Set your price and listing type</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <span className="text-muted-foreground">Start receiving inquiries and bookings</span>
                  </li>
                </ul>
                <Button asChild className="mt-6">
                  <Link href="/signup">Get Started as Seller</Link>
                </Button>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Key Benefits</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-accent mt-1 flex-shrink-0" size={20} />
                    <span className="text-muted-foreground">Secure payment processing with Stripe</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-accent mt-1 flex-shrink-0" size={20} />
                    <span className="text-muted-foreground">Access to thousands of qualified buyers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-accent mt-1 flex-shrink-0" size={20} />
                    <span className="text-muted-foreground">Detailed analytics and booking management</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-accent mt-1 flex-shrink-0" size={20} />
                    <span className="text-muted-foreground">Direct communication with interested buyers</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Setup Guide Section */}
        <section className="bg-muted/30 py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold mb-4">First Time Setup?</h2>
            <p className="text-muted-foreground mb-6">
              Follow our step-by-step guide to initialize your database and get the platform running.
            </p>
            <Button asChild variant="outline" size="lg">
              <Link href="/setup">View Database Setup Guide</Link>
            </Button>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 bg-primary/5 rounded-lg border border-primary/20 p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Whether you're buying, selling, or renting, RealEstateHub makes it easy.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/properties">Browse Properties</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/signup">Create Account</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
