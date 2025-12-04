// Type definitions for influencer data
export interface Influencer {
  id: string
  name: string
  username: string
  platform: 'Instagram' | 'TikTok' | 'YouTube' | 'Twitter' | 'LinkedIn'
  profileImage: string
  followerCount: number
  engagementRate: number
  averageLikes: number
  averageComments: number
  category: string[]
  location: string
  bio: string
  estimatedPrice: number
  availability: 'Available' | 'Busy' | 'Unavailable'
  verified: boolean
}

export interface SearchFilters {
  platform?: string
  minFollowers?: number
  maxFollowers?: number
  minEngagementRate?: number
  category?: string
  location?: string
  maxPrice?: number
}

