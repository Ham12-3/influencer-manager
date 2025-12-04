// API Route to fetch influencers from YouTube API
// This runs on the server, so API keys are secure
// Client-side code calls this route instead of YouTube API directly

import { NextRequest, NextResponse } from 'next/server'
import { searchInfluencers, applyFilters } from '@/lib/api/influencerService'

/**
 * GET /api/influencers
 * 
 * Query parameters:
 * - query: Search term (required) - e.g., "tech", "gaming", "beauty"
 * - platform: Filter by platform (optional)
 * - minFollowers: Minimum follower count (optional)
 * - maxFollowers: Maximum follower count (optional)
 * - minEngagementRate: Minimum engagement rate (optional)
 * - category: Filter by category (optional)
 * - maxPrice: Maximum estimated price (optional)
 */
export async function GET(request: NextRequest) {
  try {
    // Get query parameters from the URL
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('query') || ''

    // Search query is required
    if (!query.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: 'Search query is required. Please provide a search term (e.g., "tech", "gaming", "beauty")',
          data: [],
        },
        { status: 400 }
      )
    }

    // Build filters object from query parameters
    const filters: any = {}
    if (searchParams.get('platform')) {
      filters.platform = searchParams.get('platform')
    }
    if (searchParams.get('minFollowers')) {
      filters.minFollowers = parseInt(searchParams.get('minFollowers')!)
    }
    if (searchParams.get('maxFollowers')) {
      filters.maxFollowers = parseInt(searchParams.get('maxFollowers')!)
    }
    if (searchParams.get('minEngagementRate')) {
      filters.minEngagementRate = parseFloat(searchParams.get('minEngagementRate')!)
    }
    if (searchParams.get('category')) {
      filters.category = searchParams.get('category')
    }
    if (searchParams.get('maxPrice')) {
      filters.maxPrice = parseInt(searchParams.get('maxPrice')!)
    }

    // Search for influencers using YouTube API
    let influencers
    if (Object.keys(filters).length > 0) {
      // Search and then apply filters
      const searchResults = await searchInfluencers(query.trim())
      influencers = applyFilters(searchResults, filters)
    } else {
      // Search without filters
      influencers = await searchInfluencers(query.trim())
    }

    // Return the influencers as JSON
    return NextResponse.json({
      success: true,
      data: influencers,
      count: influencers.length,
      source: 'youtube',
    })
  } catch (error: any) {
    // Handle errors gracefully
    console.error('Error fetching influencers:', error)
    
    // Provide helpful error messages
    let errorMessage = error.message || 'Failed to fetch influencers'
    
    if (errorMessage.includes('API key')) {
      errorMessage = 'YouTube API key is not configured. Please add NEXT_PUBLIC_YOUTUBE_API_KEY to your .env.local file. See SETUP_GUIDE.md for instructions.'
    } else if (errorMessage.includes('quota')) {
      errorMessage = 'YouTube API quota exceeded. Please try again later or check your API quota in Google Cloud Console.'
    }
    
    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        data: [],
      },
      { status: 500 }
    )
  }
}

