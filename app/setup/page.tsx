'use client'

import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Check, Copy, AlertCircle } from 'lucide-react'
import { useState } from 'react'

const SQL_SCRIPT = `-- Create users table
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
CREATE INDEX IF NOT EXISTS idx_inquiries_property_id ON inquiries(property_id);`

export default function SetupPage() {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(SQL_SCRIPT)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Database Setup Guide</h1>
          <p className="text-xl text-muted-foreground mb-12">
            Follow these steps to initialize your RealEstateHub database
          </p>

          <div className="space-y-8">
            {/* Step 1 */}
            <div className="border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                  1
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">Go to Supabase SQL Editor</h2>
                  <p className="text-muted-foreground mb-4">
                    Navigate to your Supabase project dashboard and open the SQL Editor.
                  </p>
                  <ol className="list-decimal list-inside text-muted-foreground space-y-2 ml-2">
                    <li>Visit <a href="https://app.supabase.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">app.supabase.com</a></li>
                    <li>Select your RealEstateHub project</li>
                    <li>Click on "SQL Editor" in the left sidebar</li>
                    <li>Click "New Query"</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                  2
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">Copy the SQL Script</h2>
                  <p className="text-muted-foreground mb-4">
                    Copy the database initialization script below and paste it into Supabase.
                  </p>
                  <div className="relative">
                    <pre className="bg-muted p-4 rounded-lg overflow-auto max-h-96 text-sm">
                      <code>{SQL_SCRIPT}</code>
                    </pre>
                    <Button
                      onClick={copyToClipboard}
                      className="absolute top-2 right-2"
                      variant="secondary"
                      size="sm"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-2" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                  3
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">Execute the Script</h2>
                  <p className="text-muted-foreground mb-4">
                    Paste the script into the SQL editor and click "Run" to create all tables.
                  </p>
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      The script will create tables with indexes automatically. This should complete within a few seconds.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                  4
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">Verify Environment Variables</h2>
                  <p className="text-muted-foreground mb-4">
                    Ensure these environment variables are set in your Vercel project:
                  </p>
                  <div className="space-y-2 text-sm font-mono bg-muted p-4 rounded-lg">
                    <div>NEXT_PUBLIC_SUPABASE_URL</div>
                    <div>NEXT_PUBLIC_SUPABASE_ANON_KEY</div>
                    <div>STRIPE_SECRET_KEY</div>
                    <div>NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</div>
                  </div>
                  <p className="text-muted-foreground text-sm mt-4">
                    You can find these in:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2 text-sm">
                    <li><strong>Supabase:</strong> Project Settings → API</li>
                    <li><strong>Stripe:</strong> Developers → API Keys</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div className="border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                  5
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">Test the Setup</h2>
                  <p className="text-muted-foreground mb-4">
                    Go back to the home page. If everything is set up correctly, you should see the featured properties.
                  </p>
                  <Button asChild>
                    <a href="/">Go to Home</a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Troubleshooting */}
            <div className="border border-destructive/20 bg-destructive/5 rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Troubleshooting</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold mb-2">Still seeing "Database Setup Required" message?</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                    <li>Verify the SQL script executed successfully in Supabase</li>
                    <li>Check that your Supabase credentials are correct</li>
                    <li>Try refreshing the page</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-2">SQL script error?</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                    <li>Check Supabase SQL editor for the error message</li>
                    <li>Ensure you have correct permissions in Supabase</li>
                    <li>Try running the script one table at a time</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Environment variables not working?</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                    <li>Make sure variables are prefixed with NEXT_PUBLIC_ for client-side use</li>
                    <li>Redeploy after adding new environment variables</li>
                    <li>Verify the values are copied exactly without extra spaces</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg">
              <a href="/">Return to Home</a>
            </Button>
          </div>
        </div>
      </main>
    </>
  )
}
