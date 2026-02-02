'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X, Home } from 'lucide-react'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-card border-b border-border shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <Home size={28} />
          RealEstateHub
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/properties" className="text-foreground hover:text-primary">
            Browse
          </Link>
          <Link href="/how-it-works" className="text-foreground hover:text-primary">
            How It Works
          </Link>
          <Link href="/admin" className="text-foreground hover:text-primary">
            Admin
          </Link>
          <Button variant="default" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-16 left-0 right-0 bg-card border-b border-border p-4 flex flex-col gap-4 md:hidden">
            <Link href="/properties" className="text-foreground hover:text-primary">
              Browse
            </Link>
            <Link href="/how-it-works" className="text-foreground hover:text-primary">
              How It Works
            </Link>
            <Link href="/admin" className="text-foreground hover:text-primary">
              Admin
            </Link>
            <Button variant="default" asChild className="w-full">
              <Link href="/login">Login</Link>
            </Button>
            <Button variant="outline" asChild className="w-full bg-transparent">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        )}
      </nav>
    </header>
  )
}
