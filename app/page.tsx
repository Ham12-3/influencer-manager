'use client'

import { useState, useEffect, useMemo } from 'react'
import { Influencer, SearchFilters } from '@/types/influencer'
import InfluencerCard from '@/components/InfluencerCard'
import SearchFiltersComponent from '@/components/SearchFilters'

export default function Home() {
  // State management
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<SearchFilters>({})
  const [influencers, setInfluencers] = useState<Influencer[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Debounce search to avoid too many API calls
  const [debouncedQuery, setDebouncedQuery] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery)
    }, 500) // Wait 500ms after user stops typing

    return () => clearTimeout(timer)
  }, [searchQuery])

  // Fetch influencers from API when search query or filters change
  useEffect(() => {
    // Only fetch if there's a search query
    if (debouncedQuery.trim()) {
      fetchInfluencers()
    } else {
      // Clear results if no search query
      setInfluencers([])
      setError(null)
    }
  }, [debouncedQuery, filters])

  /**
   * Fetch influencers from our API route
   * This function calls /api/influencers which uses YouTube API
   */
  async function fetchInfluencers() {
    if (!debouncedQuery.trim()) {
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Build query parameters for the API call
      const params = new URLSearchParams()
      
      // Add search query (required)
      params.append('query', debouncedQuery.trim())

      // Add filters to query parameters
      if (filters.platform) {
        params.append('platform', filters.platform)
      }
      if (filters.minFollowers) {
        params.append('minFollowers', filters.minFollowers.toString())
      }
      if (filters.maxFollowers) {
        params.append('maxFollowers', filters.maxFollowers.toString())
      }
      if (filters.minEngagementRate) {
        params.append('minEngagementRate', filters.minEngagementRate.toString())
      }
      if (filters.category) {
        params.append('category', filters.category)
      }
      if (filters.maxPrice) {
        params.append('maxPrice', filters.maxPrice.toString())
      }

      // Call our API route
      const response = await fetch(`/api/influencers?${params.toString()}`)
      const result = await response.json()

      if (result.success) {
        setInfluencers(result.data)
      } else {
        setError(result.error || 'Failed to fetch influencers')
        setInfluencers([])
      }
    } catch (err: any) {
      console.error('Error fetching influencers:', err)
      setError(err.message || 'An error occurred while fetching influencers')
      setInfluencers([])
    } finally {
      setLoading(false)
    }
  }

  // Use influencers directly (filtering is done server-side)
  const filteredInfluencers = influencers

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Influencer Manager
          </h1>
          <p className="mt-2 text-gray-600">
            Discover and research influencers in your domain
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search YouTube creators (e.g., "tech", "gaming", "beauty")...'
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
              disabled={loading}
            />
            {loading && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <svg
                  className="animate-spin h-5 w-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <SearchFiltersComponent
            filters={filters}
            onFiltersChange={setFilters}
          />
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            {searchQuery.trim() ? (
              <>
                Found <span className="font-semibold">{filteredInfluencers.length}</span>{' '}
                influencer{filteredInfluencers.length !== 1 ? 's' : ''} for "{searchQuery}"
              </>
            ) : (
              'Enter a search term to find YouTube creators'
            )}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <p className="mt-1 text-sm text-red-700">{error}</p>
                <p className="mt-2 text-xs text-red-600">
                  Make sure your YouTube API key is configured in{' '}
                  <code className="bg-red-100 px-1 rounded">.env.local</code>.
                  See <code className="bg-red-100 px-1 rounded">SETUP_GUIDE.md</code> for instructions.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && filteredInfluencers.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
            <svg
              className="animate-spin h-12 w-12 text-primary-600 mx-auto"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <p className="mt-4 text-sm text-gray-600">
              Searching YouTube for creators...
            </p>
          </div>
        )}

        {/* Influencer Grid */}
        {!loading && filteredInfluencers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInfluencers.map((influencer) => (
              <InfluencerCard key={influencer.id} influencer={influencer} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredInfluencers.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              No influencers found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchQuery.trim()
                ? 'Try searching for different keywords (e.g., "tech", "gaming", "beauty")'
                : 'Enter a search term above to find YouTube creators'}
            </p>
          </div>
        )}
      </div>
    </main>
  )
}

