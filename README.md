# Influencer Manager

A modern web application for discovering and researching influencers in your domain.

## Features

- **Influencer Search**: Search real YouTube creators by keywords
- **YouTube API Integration**: Powered by YouTube Data API v3 (free tier available)
- **Advanced Filters**: Filter by platform, follower count, engagement rate, category, and price
- **Detailed Profiles**: View comprehensive influencer metrics including:
  - Follower count and engagement rate
  - Average likes and comments
  - Estimated pricing
  - Availability status
  - Categories and location
- **Modern UI**: Clean, responsive design built with Next.js and Tailwind CSS
- **Real-time Search**: Debounced search with loading states

## Quick Start

1. **Install pnpm** (if not already installed):
```bash
npm install -g pnpm
```

2. Install dependencies:
```bash
pnpm install
```

3. **Set up YouTube API** (Required):
   - See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions
   - Create `.env.local` file and add your YouTube API key:
   ```
   NEXT_PUBLIC_YOUTUBE_API_KEY=your_api_key_here
   ```

4. Run the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

5. Enter a search term (e.g., "tech", "gaming", "beauty") to find YouTube creators

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **YouTube Data API v3** - Real influencer data (required)

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── influencers/   # Influencer search API endpoint
│   ├── page.tsx           # Main search page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/             # React components
│   ├── InfluencerCard.tsx # Individual influencer card
│   └── SearchFilters.tsx  # Filter component
├── lib/                   # Utility libraries
│   └── api/               # API integration
│       ├── youtube.ts     # YouTube API client
│       └── influencerService.ts  # Service layer
├── types/                 # TypeScript type definitions
└── docs/                  # Documentation
    ├── REAL_DATA_INTEGRATION.md  # Integration guide
    └── HOW_IT_WORKS.md    # Technical explanation
```

## Documentation

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Step-by-step YouTube API setup
- **[docs/HOW_IT_WORKS.md](./docs/HOW_IT_WORKS.md)** - Technical explanation of the architecture
- **[docs/REAL_DATA_INTEGRATION.md](./docs/REAL_DATA_INTEGRATION.md)** - Options for real data integration

## How It Works

1. **User searches** → Frontend sends request to `/api/influencers` with search query
2. **API route** → Receives request and calls YouTube API
3. **Service layer** → Searches YouTube for channels matching the query
4. **Data transformation** → Converts YouTube format to our Influencer format
5. **Filtering** → Applies user filters (platform, followers, etc.)
6. **Results displayed** → Frontend shows influencer cards

See [docs/HOW_IT_WORKS.md](./docs/HOW_IT_WORKS.md) for detailed explanation.

## Requirements

- **YouTube API Key**: Required for the app to work
- **Node.js**: Version 18 or higher
- **pnpm**: Package manager (install with `npm install -g pnpm`)

## Future Enhancements

- ✅ YouTube API integration (done!)
- ✅ Mock data removed - now uses only real data (done!)
- Add influencer profile detail pages
- Implement outreach/contact functionality
- Add campaign management features
- Integrate AI-powered matching
- Add caching to reduce API calls
- Support more platforms (Instagram, TikTok)