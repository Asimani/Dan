'use client'

import { useState } from 'react'
import { Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface SearchFiltersProps {
  onSearch: (filters: {
    city: string
    listingType: string
    propertyType: string
    minPrice: string
    maxPrice: string
  }) => void
}

export function SearchFilters({ onSearch }: SearchFiltersProps) {
  const [city, setCity] = useState('')
  const [listingType, setListingType] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleSearch = () => {
    onSearch({
      city,
      listingType,
      propertyType,
      minPrice,
      maxPrice,
    })
  }

  return (
    <div className="bg-card rounded-lg shadow-md p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">City</label>
          <Input
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Listing Type</label>
          <select
            value={listingType}
            onChange={(e) => setListingType(e.target.value)}
            className="w-full px-3 py-2 border border-input rounded-md bg-background"
          >
            <option value="">All Types</option>
            <option value="sale">Sale</option>
            <option value="rent">Rent</option>
          </select>
        </div>
      </div>

      {showAdvanced && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pb-4 border-b">
          <div>
            <label className="block text-sm font-medium mb-2">
              Property Type
            </label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-md bg-background"
            >
              <option value="">All Properties</option>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
              <option value="commercial">Commercial</option>
              <option value="land">Land</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Price Range
            </label>
            <div className="flex gap-2">
              <Input
                placeholder="Min"
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
              <Input
                placeholder="Max"
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <Button
          onClick={handleSearch}
          className="flex-1 gap-2"
          size="lg"
        >
          <Search size={20} />
          Search
        </Button>
        <Button
          variant="outline"
          onClick={() => setShowAdvanced(!showAdvanced)}
          size="lg"
          className="gap-2"
        >
          <Filter size={20} />
          {showAdvanced ? 'Hide' : 'Advanced'}
        </Button>
      </div>
    </div>
  )
}
