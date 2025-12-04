# YouTube API Setup Guide

This guide will walk you through setting up the YouTube Data API v3 to get real influencer data.

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account
3. Click on the project dropdown at the top
4. Click **"New Project"**
5. Enter a project name (e.g., "Influencer Manager")
6. Click **"Create"**

## Step 2: Enable YouTube Data API v3

1. In your Google Cloud project, go to **"APIs & Services"** → **"Library"**
2. Search for **"YouTube Data API v3"**
3. Click on it and then click **"Enable"**
4. Wait for it to enable (takes a few seconds)

## Step 3: Create API Credentials

1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"+ CREATE CREDENTIALS"** at the top
3. Select **"API key"**
4. Your API key will be created and displayed
5. **Copy this key** - you'll need it in the next step

### Important: Restrict Your API Key (Recommended)

For security, you should restrict your API key:

1. Click on your newly created API key
2. Under **"API restrictions"**, select **"Restrict key"**
3. Choose **"YouTube Data API v3"** from the list
4. Under **"Application restrictions"**, you can:
   - For development: Select **"None"** (or **"HTTP referrers"** and add `localhost:3000`)
   - For production: Add your domain
5. Click **"Save"**

## Step 4: Add API Key to Your Project

1. In your project root directory, create a file named `.env.local`
   - If it already exists, just open it
2. Add your API key:
   ```
   NEXT_PUBLIC_YOUTUBE_API_KEY=your_actual_api_key_here
   ```
   Replace `your_actual_api_key_here` with the key you copied

3. **Important**: Make sure `.env.local` is in your `.gitignore` file (it should be by default)

## Step 5: Restart Your Development Server

1. Stop your current dev server (Ctrl+C)
2. Start it again:
   ```bash
   pnpm dev
   ```

## Step 6: Test the Integration

1. Open your app at `http://localhost:3000`
2. Toggle the **"Data Source"** switch to **"YouTube API"**
3. Search for something like:
   - "tech"
   - "gaming"
   - "beauty"
   - "fitness"
4. You should see real YouTube creators appear!

## Understanding the Free Tier

YouTube Data API v3 has a **free quota**:
- **10,000 units per day** (free)
- Each search request costs **100 units**
- Each channel details request costs **1 unit**

This means you can make approximately **100 searches per day** for free.

### What Happens When You Exceed the Quota?

- You'll get an error message
- The app will automatically fall back to mock data
- Your quota resets at midnight Pacific Time

## Troubleshooting

### Error: "YouTube API key is not configured"

**Solution**: 
- Make sure `.env.local` exists in your project root
- Check that the variable name is exactly: `NEXT_PUBLIC_YOUTUBE_API_KEY`
- Restart your dev server after adding the key

### Error: "API key not valid"

**Solution**:
- Make sure you copied the entire API key
- Check that YouTube Data API v3 is enabled in your Google Cloud project
- Verify the API key restrictions allow your usage

### Error: "Quota exceeded"

**Solution**:
- You've used your daily free quota (10,000 units)
- Wait until midnight Pacific Time for it to reset
- Or upgrade to a paid plan in Google Cloud Console

### No Results Appearing

**Solution**:
- Try different search terms
- Make sure the toggle is set to "YouTube API"
- Check the browser console for errors
- Verify your API key is working by testing it directly

## Testing Your API Key

You can test your API key directly in your browser:

```
https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=tech&key=YOUR_API_KEY
```

Replace `YOUR_API_KEY` with your actual key. You should see JSON data with YouTube channels.

## Security Best Practices

1. **Never commit `.env.local` to Git** - It's already in `.gitignore`
2. **Restrict your API key** - Only allow YouTube Data API v3
3. **Use environment variables in production** - Set them in your hosting platform (Vercel, Netlify, etc.)
4. **Monitor your usage** - Check Google Cloud Console for API usage

## Next Steps

Once you have YouTube API working, you can:
- Add more data sources (Instagram, TikTok, etc.)
- Store influencer data in a database
- Add caching to reduce API calls
- Implement rate limiting

## Need Help?

- [YouTube Data API Documentation](https://developers.google.com/youtube/v3)
- [Google Cloud Console](https://console.cloud.google.com/)
- [API Quota Information](https://developers.google.com/youtube/v3/getting-started#quota)

