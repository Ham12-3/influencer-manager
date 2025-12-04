import { Influencer } from '@/types/influencer'
import Image from 'next/image'

interface InfluencerCardProps {
  influencer: Influencer
}

export default function InfluencerCard({ influencer }: InfluencerCardProps) {
  // Format large numbers (e.g., 125000 -> 125K)
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  // Get availability badge color
  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Available':
        return 'bg-green-100 text-green-800'
      case 'Busy':
        return 'bg-yellow-100 text-yellow-800'
      case 'Unavailable':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  // Get platform icon/color
  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'Instagram':
        return 'bg-gradient-to-r from-purple-500 to-pink-500'
      case 'TikTok':
        return 'bg-black'
      case 'YouTube':
        return 'bg-red-600'
      case 'Twitter':
        return 'bg-blue-400'
      case 'LinkedIn':
        return 'bg-blue-700'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200">
      {/* Header with profile image and basic info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Image
                src={influencer.profileImage}
                alt={influencer.name}
                width={64}
                height={64}
                className="rounded-full object-cover"
              />
              {influencer.verified && (
                <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {influencer.name}
              </h3>
              <p className="text-sm text-gray-500">{influencer.username}</p>
            </div>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(
              influencer.availability
            )}`}
          >
            {influencer.availability}
          </span>
        </div>

        {/* Platform badge */}
        <div className="flex items-center space-x-2 mb-3">
          <span
            className={`px-2 py-1 rounded text-xs font-medium text-white ${getPlatformColor(
              influencer.platform
            )}`}
          >
            {influencer.platform}
          </span>
          <span className="text-sm text-gray-600">
            {influencer.location}
          </span>
        </div>

        {/* Bio */}
        <p className="text-sm text-gray-700 mb-4 line-clamp-2">
          {influencer.bio}
        </p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Followers</p>
            <p className="text-lg font-bold text-gray-900">
              {formatNumber(influencer.followerCount)}
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Engagement Rate</p>
            <p className="text-lg font-bold text-gray-900">
              {influencer.engagementRate}%
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Avg. Likes</p>
            <p className="text-lg font-bold text-gray-900">
              {formatNumber(influencer.averageLikes)}
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Est. Price</p>
            <p className="text-lg font-bold text-primary-600">
              ${formatNumber(influencer.estimatedPrice)}
            </p>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-4">
          {influencer.category.map((cat) => (
            <span
              key={cat}
              className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs font-medium"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <button className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors">
            View Profile
          </button>
          <button className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
            Contact
          </button>
        </div>
      </div>
    </div>
  )
}

