# How the YouTube API Integration Works

This document explains how the influencer search feature works with the YouTube API.

## Architecture Overview

```
User Types Search → Frontend (React) → API Route (/api/influencers) → YouTube API → Results
```

## Component Breakdown

### 1. Frontend (`app/page.tsx`)

**What it does:**
- Displays the search interface
- Manages user input (search query, filters)
- Calls our API route to get influencer data
- Shows loading states and errors
- Displays influencer cards

**Key Features:**
- **Debounced Search**: Waits 500ms after user stops typing before searching (prevents too many API calls)
- **Toggle Switch**: Lets you switch between mock data and YouTube API
- **Real-time Filtering**: Applies filters on the client side for instant feedback
- **Error Handling**: Shows friendly error messages if API fails

**How it works:**
```typescript
// When user types, we wait 500ms (debounce)
useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedQuery(searchQuery)
  }, 500)
  return () => clearTimeout(timer)
}, [searchQuery])

// When search query changes, fetch from API
useEffect(() => {
  fetchInfluencers()
}, [debouncedQuery, filters, useYouTubeAPI])
```

### 2. API Route (`app/api/influencers/route.ts`)

**What it does:**
- Receives search requests from the frontend
- Decides whether to use YouTube API or mock data
- Calls the appropriate service function
- Returns JSON response with influencer data

**Why we need this:**
- **Security**: API keys stay on the server (never exposed to browser)
- **CORS**: Avoids cross-origin issues
- **Rate Limiting**: Can implement caching and rate limiting here
- **Error Handling**: Centralized error handling

**How it works:**
```typescript
// Gets query parameters from URL
const query = searchParams.get('query') || ''
const useYouTube = searchParams.get('useYouTube') === 'true'

// Calls service function
const influencers = await searchInfluencers(query, filters, {
  useYouTubeAPI: useYouTube
})

// Returns JSON response
return NextResponse.json({ success: true, data: influencers })
```

### 3. Service Layer (`lib/api/influencerService.ts`)

**What it does:**
- Abstracts the data source (mock vs. YouTube)
- Handles filtering logic
- Provides a consistent interface

**Why we need this:**
- **Flexibility**: Easy to switch between data sources
- **Reusability**: Same code works with different APIs
- **Maintainability**: Changes to data source don't affect frontend

**How it works:**
```typescript
// Checks which data source to use
if (useYouTubeAPI) {
  // Call YouTube API
  const results = await searchYouTubeChannels(query)
  return applyFilters(results, filters)
} else {
  // Use mock data
  return filterMockInfluencers(query, filters)
}
```

### 4. YouTube API Integration (`lib/api/youtube.ts`)

**What it does:**
- Makes actual calls to YouTube Data API v3
- Transforms YouTube data into our Influencer format
- Calculates metrics (engagement rate, estimated price)

**How it works:**

#### Step 1: Search for Channels
```typescript
// Search YouTube for channels matching the query
const searchResponse = await fetch(
  `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${query}&key=${API_KEY}`
)
```

#### Step 2: Get Channel Details
```typescript
// Get detailed statistics for each channel
const channelResponse = await fetch(
  `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelIds}&key=${API_KEY}`
)
```

#### Step 3: Transform Data
```typescript
// Convert YouTube format to our Influencer format
return {
  id: channel.id,
  name: channel.snippet.title,
  followerCount: subscriberCount,
  engagementRate: calculateEngagementRate(...),
  // ... etc
}
```

## Data Flow Example

Let's trace what happens when you search for "tech":

1. **User types "tech"** in search box
2. **Frontend waits 500ms** (debounce)
3. **Frontend calls** `/api/influencers?query=tech&useYouTube=true`
4. **API route receives request** and extracts parameters
5. **API route calls** `searchInfluencers("tech", {}, { useYouTubeAPI: true })`
6. **Service layer calls** `searchYouTubeChannels("tech")`
7. **YouTube API function**:
   - Searches YouTube: `GET /search?q=tech&type=channel`
   - Gets channel IDs from results
   - Fetches details: `GET /channels?id=...`
   - Transforms data to Influencer format
8. **Data flows back** through the chain
9. **Frontend displays** influencer cards

## Key Concepts Explained

### Debouncing
**Problem**: User types "tech" → 4 API calls (t, te, tec, tech)  
**Solution**: Wait 500ms after user stops typing  
**Result**: Only 1 API call when user finishes typing

### API Key Security
**Problem**: If API key is in frontend code, anyone can steal it  
**Solution**: Keep API key on server (in `.env.local`)  
**Result**: API key never exposed to browser

### Data Transformation
**Problem**: YouTube API returns different format than our app expects  
**Solution**: Transform in `youtube.ts`  
**Result**: Consistent data format throughout app

### Error Handling
**Problem**: API might fail (quota exceeded, network error, etc.)  
**Solution**: Try-catch blocks + fallback to mock data  
**Result**: App still works even if API fails

## Metrics Calculation

### Engagement Rate
```typescript
// Simplified calculation
const engagementRate = (totalViews / videoCount / subscriberCount) * 100
// Real calculation would need recent video engagement data
```

### Estimated Price
```typescript
// Rough estimate: $1 per 1000 subscribers, minimum $500
const estimatedPrice = Math.max(500, Math.floor(subscriberCount / 1000))
```

### Average Likes
```typescript
// Estimate: 10% of views become likes
const averageLikes = Math.floor(totalViews / videoCount * 0.1)
```

**Note**: These are simplified estimates. Real influencer pricing depends on many factors.

## Environment Variables

### `.env.local` (Local Development)
```
NEXT_PUBLIC_YOUTUBE_API_KEY=your_key_here
```

### Why `NEXT_PUBLIC_` prefix?
- Next.js only exposes environment variables to the browser if they start with `NEXT_PUBLIC_`
- But we're using it in an API route (server-side), so it works either way
- Using the prefix allows us to use it in client code if needed later

## API Quota Management

### Free Tier Limits
- **10,000 units per day**
- Search request: **100 units**
- Channel details: **1 unit**

### Cost Calculation
- 1 search + 10 channel details = 100 + 10 = 110 units
- You can do this ~90 times per day for free

### Best Practices
1. **Cache results** - Don't search the same thing twice
2. **Debounce searches** - Wait for user to finish typing
3. **Limit results** - Only fetch what you need
4. **Monitor usage** - Check Google Cloud Console

## Future Improvements

1. **Caching**: Store results in database/cache to reduce API calls
2. **Rate Limiting**: Prevent too many requests
3. **More Platforms**: Add Instagram, TikTok APIs
4. **Better Metrics**: Use actual engagement data instead of estimates
5. **Database**: Store influencer data for faster loading
6. **Background Jobs**: Update influencer data periodically

## Common Questions

### Q: Why not call YouTube API directly from frontend?
**A**: Security - API keys would be exposed. Also, CORS restrictions.

### Q: Can I use this in production?
**A**: Yes, but you'll need to:
- Set up proper error handling
- Add caching
- Monitor API quota
- Set environment variables in your hosting platform

### Q: What if YouTube API is down?
**A**: The app automatically falls back to mock data, so it still works.

### Q: How accurate are the metrics?
**A**: Engagement rate and pricing are estimates. For accurate data, you'd need:
- Recent video engagement data
- Historical campaign data
- Industry benchmarks

### Q: Can I add more platforms?
**A**: Yes! Just create similar functions for Instagram, TikTok, etc., and add them to the service layer.

