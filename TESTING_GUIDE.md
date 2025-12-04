# Testing Guide - How to Test the Application

This guide will walk you through testing the influencer manager application step by step.

## Prerequisites

Before testing, make sure you have:

1. ✅ **Node.js installed** (version 18 or higher)
2. ✅ **pnpm installed** (install with `npm install -g pnpm`)
3. ✅ **YouTube API key** (see setup below)
4. ✅ **Dependencies installed** (`pnpm install`)

---

## Step 1: Get Your YouTube API Key (5 minutes)

### Quick Setup:

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/
   - Sign in with your Google account

2. **Create or Select Project**
   - Click project dropdown at top
   - Click "New Project" (or select existing)
   - Name it (e.g., "Influencer Manager")
   - Click "Create"

3. **Enable YouTube Data API v3**
   - Go to "APIs & Services" → "Library"
   - Search for "YouTube Data API v3"
   - Click on it → Click "Enable"

4. **Create API Key**
   - Go to "APIs & Services" → "Credentials"
   - Click "+ CREATE CREDENTIALS" → "API key"
   - Copy your API key (looks like: `AIzaSy...`)

5. **Add to Project**
   - Create `.env.local` file in project root
   - Add this line:
     ```
     NEXT_PUBLIC_YOUTUBE_API_KEY=your_actual_api_key_here
     ```
   - Save the file

**⚠️ Important**: Make sure `.env.local` is in your `.gitignore` (it should be by default)

---

## Step 2: Install pnpm (if not installed)

If you don't have pnpm installed:

```bash
npm install -g pnpm
```

## Step 3: Install Dependencies

If you haven't already:

```bash
pnpm install
```

This installs all required packages (Next.js, React, TypeScript, etc.)

---

## Step 4: Start the Development Server

```bash
pnpm dev
```

You should see:
```
✓ Ready in 2.5s
○ Local:        http://localhost:3000
```

---

## Step 5: Open the Application

1. Open your browser
2. Go to: **http://localhost:3000**
3. You should see the Influencer Manager interface

---

## Step 6: Test the Application

### Test 1: Basic Search

**What to test:**
- Search for YouTube creators

**Steps:**
1. In the search box, type: `tech`
2. Wait 0.5 seconds (auto-searches)
3. You should see loading spinner
4. Results should appear showing YouTube creators

**Expected result:**
- ✅ Loading spinner appears
- ✅ YouTube creators appear in cards
- ✅ Each card shows: name, followers, engagement rate, price
- ✅ Results count shows number found

**If it fails:**
- Check browser console (F12) for errors
- Verify API key is in `.env.local`
- Restart dev server after adding API key

---

### Test 2: Different Search Terms

Try these searches to test different categories:

| Search Term | Expected Results |
|------------|------------------|
| `tech` | Technology creators |
| `gaming` | Gaming channels |
| `beauty` | Beauty & makeup creators |
| `fitness` | Fitness & health channels |
| `cooking` | Food & cooking channels |
| `travel` | Travel vloggers |

**What to verify:**
- ✅ Different results for each search
- ✅ Results are relevant to search term
- ✅ All cards display correctly

---

### Test 3: Filters

**Test Platform Filter:**
1. Search for: `tech`
2. In filters, select "YouTube" platform
3. Verify all results are YouTube channels

**Test Follower Count:**
1. Search for: `gaming`
2. Set "Min Followers" to: `100000`
3. Verify all results have 100K+ followers

**Test Engagement Rate:**
1. Search for: `beauty`
2. Set "Min Engagement Rate" to: `3.0`
3. Verify all results have 3%+ engagement

**Test Category:**
1. Search for: `fitness`
2. Select "Fitness" category
3. Verify results match category

**Test Price:**
1. Search for: `tech`
2. Set "Max Price" to: `2000`
3. Verify all estimated prices are ≤ $2000

---

### Test 4: Multiple Filters Combined

**Test:**
1. Search: `gaming`
2. Set filters:
   - Platform: YouTube
   - Min Followers: 50000
   - Max Price: 3000
3. Verify results match ALL criteria

---

### Test 5: Empty Search

**Test:**
1. Leave search box empty
2. Try to search (shouldn't trigger API call)
3. Should show: "Enter a search term to find YouTube creators"

**Expected:**
- ✅ No API call made
- ✅ Helpful message displayed
- ✅ No error messages

---

### Test 6: No Results

**Test:**
1. Search for something very specific: `xyzabc123nonexistent`
2. Should show "No influencers found" message

**Expected:**
- ✅ No error (just empty state)
- ✅ Helpful message: "Try searching for different keywords"
- ✅ UI doesn't break

---

### Test 7: Error Handling

**Test API Key Missing:**
1. Temporarily rename `.env.local` to `.env.local.backup`
2. Restart dev server
3. Try to search
4. Should show error about API key

**Expected:**
- ✅ Clear error message
- ✅ Instructions on how to fix
- ✅ App doesn't crash

**Test Invalid API Key:**
1. In `.env.local`, change API key to: `invalid_key`
2. Restart dev server
3. Try to search
4. Should show API error

**Expected:**
- ✅ Error message displayed
- ✅ Helpful troubleshooting info

**After testing, restore your real API key!**

---

## Step 7: Check Browser Console

Open browser DevTools (F12) and check:

1. **Console Tab**
   - Should have no red errors
   - May see API calls in Network tab

2. **Network Tab**
   - When you search, should see request to `/api/influencers`
   - Check response status (should be 200)
   - Check response data (should have influencers array)

---

## Step 8: Test Responsive Design

**Test on different screen sizes:**
1. Resize browser window
2. Test mobile view (Chrome DevTools → Toggle device toolbar)
3. Verify:
   - ✅ Cards stack properly on mobile
   - ✅ Filters are accessible
   - ✅ Search bar is usable
   - ✅ No horizontal scrolling

---

## Step 9: Performance Testing

**Test search speed:**
1. Search for: `tech`
2. Note time from typing to results
3. Should be < 2 seconds typically

**Test debouncing:**
1. Type quickly: `t` → `te` → `tec` → `tech`
2. Should only make ONE API call (not 4)
3. Check Network tab to verify

---

## Common Issues & Solutions

### Issue: "YouTube API key is not configured"

**Solution:**
- Check `.env.local` exists in project root
- Verify variable name: `NEXT_PUBLIC_YOUTUBE_API_KEY`
- Restart dev server after adding key
- Make sure no typos in API key

### Issue: "API key not valid"

**Solution:**
- Verify API key is correct
- Check YouTube Data API v3 is enabled in Google Cloud
- Verify API key restrictions allow your usage

### Issue: "Quota exceeded"

**Solution:**
- You've used your daily free quota (10,000 units)
- Wait until midnight Pacific Time
- Or upgrade to paid plan

### Issue: No results appearing

**Solution:**
- Try different search terms
- Check browser console for errors
- Verify API key is working
- Check Network tab for API response

### Issue: Loading spinner never stops

**Solution:**
- Check browser console for errors
- Verify API key is configured
- Check Network tab - is API call completing?
- Try refreshing the page

---

## Quick Test Checklist

Use this checklist to verify everything works:

- [ ] App loads at http://localhost:3000
- [ ] Search box is visible and functional
- [ ] Filters panel is visible
- [ ] Search for "tech" returns results
- [ ] Results show influencer cards
- [ ] Each card displays: name, followers, engagement, price
- [ ] Platform filter works
- [ ] Follower count filter works
- [ ] Engagement rate filter works
- [ ] Category filter works
- [ ] Price filter works
- [ ] Multiple filters work together
- [ ] Empty search shows helpful message
- [ ] No results shows helpful message
- [ ] Error messages are clear
- [ ] Loading spinner appears during search
- [ ] No console errors
- [ ] Responsive on mobile

---

## Advanced Testing

### Test API Directly

You can test the API endpoint directly:

```bash
# In browser or terminal
curl "http://localhost:3000/api/influencers?query=tech"
```

Should return JSON with influencers array.

### Test with Different Query Parameters

```bash
# With filters
curl "http://localhost:3000/api/influencers?query=gaming&minFollowers=100000&maxPrice=2000"
```

---

## What Success Looks Like

✅ **Successful test:**
- Search returns relevant YouTube creators
- All filters work correctly
- UI is responsive and fast
- Error messages are helpful
- No console errors
- Cards display all information correctly

---

## Next Steps After Testing

Once everything works:

1. **Test with real use cases**
   - Search for creators in your niche
   - Test filters you'll actually use
   - Verify data accuracy

2. **Check API quota**
   - Monitor usage in Google Cloud Console
   - Plan for production usage

3. **Consider improvements**
   - Add caching to reduce API calls
   - Add more filters
   - Improve error handling
   - Add loading states

---

## Need Help?

- Check `SETUP_GUIDE.md` for API key setup
- Check `docs/HOW_IT_WORKS.md` for technical details
- Check browser console for specific errors
- Verify API key in Google Cloud Console

---

**Happy Testing! 🚀**

