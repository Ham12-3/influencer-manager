# Quick Start - YouTube API Integration

## 🚀 Get Real Influencer Data in 5 Minutes

### Step 1: Get YouTube API Key (2 minutes)

1. Go to https://console.cloud.google.com/
2. Create a new project (or use existing)
3. Enable "YouTube Data API v3"
4. Create API credentials → API Key
5. Copy your API key

### Step 2: Add API Key to Project (1 minute)

1. Create `.env.local` file in project root
2. Add this line:
   ```
   NEXT_PUBLIC_YOUTUBE_API_KEY=paste_your_key_here
   ```
3. Save the file

### Step 3: Install pnpm (if needed)

If you don't have pnpm installed:
```bash
npm install -g pnpm
```

### Step 4: Install Dependencies & Start Server

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Step 5: Test It! (1 minute)

1. Open http://localhost:3000
2. Search for "tech" or "gaming"
3. See real YouTube creators! 🎉

## 📖 What You Just Did

- **Before**: App used mock/fake data
- **After**: App searches real YouTube creators
- **Free**: 10,000 API calls per day (plenty for testing)

## 🎯 How to Use

### Search for Influencers
- Type keywords like: "tech", "gaming", "beauty", "fitness"
- Wait 0.5 seconds (auto-searches)
- Results appear automatically

### Switch Between Data Sources
- **Mock Data**: Fast, no API needed, good for testing UI
- **YouTube API**: Real data, requires API key, limited by quota

### Filters Work Too!
- Platform: Filter to YouTube only
- Followers: Set min/max follower count
- Engagement: Set minimum engagement rate
- Category: Filter by content category
- Price: Set maximum estimated price

## ❓ Troubleshooting

**"YouTube API key is not configured"**
→ Check `.env.local` exists and has the correct variable name

**"API key not valid"**
→ Make sure YouTube Data API v3 is enabled in Google Cloud

**"No results found"**
→ Try different search terms (e.g., "tech", "gaming", "beauty")

**"Quota exceeded"**
→ You've used your daily free quota. Wait until tomorrow or upgrade.

## 📚 More Help

- **Detailed Setup**: See [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- **How It Works**: See [docs/HOW_IT_WORKS.md](./docs/HOW_IT_WORKS.md)
- **Other Options**: See [docs/REAL_DATA_INTEGRATION.md](./docs/REAL_DATA_INTEGRATION.md)

## 💡 Pro Tips

1. **Start with mock data** to test the UI
2. **Use YouTube API** when you want real data
3. **Search broadly** - try "tech" not "tech reviewer in San Francisco"
4. **Check quota** in Google Cloud Console if you hit limits
5. **Cache results** - don't search the same thing twice

## 🎓 Understanding the Code

- `app/page.tsx` - Main search interface
- `app/api/influencers/route.ts` - API endpoint (server-side)
- `lib/api/youtube.ts` - YouTube API integration
- `lib/api/influencerService.ts` - Service layer (switches between mock/real)

The app automatically:
- Waits 500ms after you stop typing (debouncing)
- Shows loading spinner while searching
- Falls back to mock data if API fails
- Handles errors gracefully

---

**That's it!** You now have real influencer data. 🎉

