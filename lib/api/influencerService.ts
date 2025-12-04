// Influencer service layer - handles YouTube API integration
// This service layer provides a clean interface for fetching and filtering influencers

import { Influencer } from '@/types/influencer'
import { searchYouTubeChannels } from './youtube'

/**
 * Main service to search for influencers using YouTube API
 * @param query - Search term (e.g., "tech", "gaming", "beauty")
 * @param filters - Optional filters to apply
 * @returns Array of influencers matching the search and filters
 */
export async function searchInfluencers(
  query: string,
  filters?: any
): Promise<Influencer[]> {
  if (!query || !query.trim()) {
    throw new Error('Search query is required')
  }

  try {
    // Search YouTube for channels matching the query
    const youtubeResults = await searchYouTubeChannels(query.trim(), 20)
    
    // Apply filters if provided
    if (filters && Object.keys(filters).length > 0) {
      return applyFilters(youtubeResults, filters)
    }
    
    return youtubeResults
  } catch (error) {
    console.error('Error searching influencers:', error)
    throw error
  }
}

/**
 * Apply filters to influencer array
 * Filters influencers based on platform, followers, engagement rate, category, and price
 */
export function applyFilters(influencers: Influencer[], filters: any): Influencer[] {
  return influencers.filter((influencer) => {
    // Platform filter
    if (filters.platform && influencer.platform !== filters.platform) {
      return false
    }

    // Follower count filters
    if (filters.minFollowers && influencer.followerCount < filters.minFollowers) {
      return false
    }

    if (filters.maxFollowers && influencer.followerCount > filters.maxFollowers) {
      return false
    }

    // Engagement rate filter
    if (
      filters.minEngagementRate &&
      influencer.engagementRate < filters.minEngagementRate
    ) {
      return false
    }

    // Category filter
    if (filters.category && !influencer.category.includes(filters.category)) {
      return false
    }

    // Price filter
    if (filters.maxPrice && influencer.estimatedPrice > filters.maxPrice) {
      return false
    }

    return true
  })
}

