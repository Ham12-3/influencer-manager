// YouTube Data API v3 integration
// Get your API key from: https://console.cloud.google.com/

import { Influencer } from '@/types/influencer'

const YOUTUBE_API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY || ''
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3'

interface YouTubeChannelResponse {
  items: Array<{
    id: string
    snippet: {
      title: string
      description: string
      customUrl?: string
      thumbnails: {
        high: { url: string }
      }
    }
    statistics: {
      subscriberCount: string
      videoCount: string
      viewCount: string
    }
  }>
}

/**
 * Search for YouTube channels by keyword
 */
export async function searchYouTubeChannels(
  query: string,
  maxResults: number = 10
): Promise<Influencer[]> {
  if (!YOUTUBE_API_KEY) {
    throw new Error('YouTube API key is not configured')
  }

  try {
    // Step 1: Search for channels
    const searchResponse = await fetch(
      `${YOUTUBE_API_BASE}/search?part=snippet&type=channel&q=${encodeURIComponent(
        query
      )}&maxResults=${maxResults}&key=${YOUTUBE_API_KEY}`
    )

    if (!searchResponse.ok) {
      throw new Error(`YouTube API error: ${searchResponse.statusText}`)
    }

    const searchData = await searchResponse.json()
    const channelIds = searchData.items.map((item: any) => item.snippet.channelId).join(',')

    // Step 2: Get detailed channel statistics
    const channelResponse = await fetch(
      `${YOUTUBE_API_BASE}/channels?part=snippet,statistics&id=${channelIds}&key=${YOUTUBE_API_KEY}`
    )

    if (!channelResponse.ok) {
      throw new Error(`YouTube API error: ${channelResponse.statusText}`)
    }

    const channelData: YouTubeChannelResponse = await channelResponse.json()

    // Step 3: Transform to Influencer format
    return channelData.items.map((channel) => {
      const subscriberCount = parseInt(channel.statistics.subscriberCount) || 0
      const videoCount = parseInt(channel.statistics.videoCount) || 0
      const viewCount = parseInt(channel.statistics.viewCount) || 0

      // Calculate estimated engagement rate (simplified)
      // Real calculation would need recent video data
      const estimatedEngagementRate = videoCount > 0 
        ? Math.min(5.0, (viewCount / videoCount / subscriberCount) * 100)
        : 2.0

      // Estimate average likes (10% of views is a rough estimate)
      const estimatedAverageLikes = Math.floor(viewCount / videoCount * 0.1) || 0

      // Estimate price based on subscribers ($1 per 1000 subscribers, minimum $500)
      const estimatedPrice = Math.max(500, Math.floor(subscriberCount / 1000))

      return {
        id: channel.id,
        name: channel.snippet.title,
        username: channel.snippet.customUrl || `@${channel.snippet.title.toLowerCase().replace(/\s+/g, '')}`,
        platform: 'YouTube',
        profileImage: channel.snippet.thumbnails.high.url,
        followerCount: subscriberCount,
        engagementRate: parseFloat(estimatedEngagementRate.toFixed(1)),
        averageLikes: estimatedAverageLikes,
        averageComments: Math.floor(estimatedAverageLikes * 0.05), // Rough estimate
        category: extractCategories(channel.snippet.description),
        location: '', // YouTube API doesn't provide location
        bio: channel.snippet.description || '',
        estimatedPrice,
        availability: 'Available', // Default, would need separate tracking
        verified: false, // Would need to check verification status separately
      }
    })
  } catch (error) {
    console.error('Error fetching YouTube data:', error)
    throw error
  }
}

/**
 * Get a specific YouTube channel by channel ID
 */
export async function getYouTubeChannelById(channelId: string): Promise<Influencer | null> {
  if (!YOUTUBE_API_KEY) {
    throw new Error('YouTube API key is not configured')
  }

  try {
    const response = await fetch(
      `${YOUTUBE_API_BASE}/channels?part=snippet,statistics&id=${channelId}&key=${YOUTUBE_API_KEY}`
    )

    if (!response.ok) {
      throw new Error(`YouTube API error: ${response.statusText}`)
    }

    const data: YouTubeChannelResponse = await response.json()

    if (data.items.length === 0) {
      return null
    }

    const channel = data.items[0]
    const subscriberCount = parseInt(channel.statistics.subscriberCount) || 0
    const videoCount = parseInt(channel.statistics.videoCount) || 0
    const viewCount = parseInt(channel.statistics.viewCount) || 0

    const estimatedEngagementRate = videoCount > 0 
      ? Math.min(5.0, (viewCount / videoCount / subscriberCount) * 100)
      : 2.0

    const estimatedAverageLikes = Math.floor(viewCount / videoCount * 0.1) || 0
    const estimatedPrice = Math.max(500, Math.floor(subscriberCount / 1000))

    return {
      id: channel.id,
      name: channel.snippet.title,
      username: channel.snippet.customUrl || `@${channel.snippet.title.toLowerCase().replace(/\s+/g, '')}`,
      platform: 'YouTube',
      profileImage: channel.snippet.thumbnails.high.url,
      followerCount: subscriberCount,
      engagementRate: parseFloat(estimatedEngagementRate.toFixed(1)),
      averageLikes: estimatedAverageLikes,
      averageComments: Math.floor(estimatedAverageLikes * 0.05),
      category: extractCategories(channel.snippet.description),
      location: '',
      bio: channel.snippet.description || '',
      estimatedPrice,
      availability: 'Available',
      verified: false,
    }
  } catch (error) {
    console.error('Error fetching YouTube channel:', error)
    throw error
  }
}

/**
 * Extract categories from description (simple keyword matching)
 * In production, you'd use NLP or a category classification service
 */
function extractCategories(description: string): string[] {
  const categories: string[] = []
  const lowerDesc = description.toLowerCase()

  const categoryKeywords: Record<string, string[]> = {
    'Tech': ['tech', 'technology', 'software', 'coding', 'programming', 'ai', 'machine learning'],
    'Gaming': ['gaming', 'game', 'gamer', 'esports', 'streaming'],
    'Beauty': ['beauty', 'makeup', 'cosmetic', 'skincare'],
    'Fashion': ['fashion', 'style', 'outfit', 'clothing'],
    'Fitness': ['fitness', 'workout', 'gym', 'exercise', 'health'],
    'Food': ['food', 'cooking', 'recipe', 'restaurant', 'chef'],
    'Travel': ['travel', 'traveling', 'vacation', 'trip', 'destination'],
    'Lifestyle': ['lifestyle', 'life', 'daily', 'vlog'],
    'Entertainment': ['entertainment', 'comedy', 'funny', 'humor'],
    'Business': ['business', 'entrepreneur', 'startup', 'finance'],
  }

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some(keyword => lowerDesc.includes(keyword))) {
      categories.push(category)
    }
  }

  return categories.length > 0 ? categories : ['Lifestyle']
}

