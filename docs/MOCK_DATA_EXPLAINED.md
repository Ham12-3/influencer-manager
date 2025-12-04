# Mock Data System - Complete Breakdown

This document explains **everything** that makes the mock data work in this application.

## 📋 Table of Contents

1. [Core Components](#core-components)
2. [Data Flow](#data-flow)
3. [File-by-File Breakdown](#file-by-file-breakdown)
4. [How Filtering Works](#how-filtering-works)
5. [How Search Works](#how-search-works)
6. [Type Safety](#type-safety)
7. [Visual Representation](#visual-representation)

---

## Core Components

The mock data system consists of **5 main parts**:

1. **Data Storage** (`data/mockInfluencers.ts`) - The actual data
2. **Type Definitions** (`types/influencer.ts`) - Data structure
3. **Service Layer** (`lib/api/influencerService.ts`) - Business logic
4. **API Route** (`app/api/influencers/route.ts`) - Server endpoint
5. **Frontend** (`app/page.tsx`) - User interface

---

## Data Flow

```
User Action → Frontend → API Route → Service Layer → Mock Data → Results Back
```

### Step-by-Step Flow:

1. **User opens page** → Frontend calls `/api/influencers`
2. **API Route receives request** → Checks `useYouTube` parameter
3. **Service Layer** → Sees `useMockData: true` → Calls `filterMockInfluencers()`
4. **Filter Function** → Gets data from `mockInfluencers` array
5. **Applies search & filters** → Returns filtered results
6. **API Route** → Returns JSON response
7. **Frontend** → Displays influencer cards

---

## File-by-File Breakdown

### 1. `data/mockInfluencers.ts` - The Data Source

**What it is:**
- A TypeScript file that exports an array of influencer objects
- Contains 8 sample influencers with complete data

**What it contains:**
```typescript
export const mockInfluencers: Influencer[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    username: '@sarahchen',
    platform: 'Instagram',
    // ... all other fields
  },
  // ... 7 more influencers
]
```

**Key Points:**
- ✅ **Exported constant** - Can be imported anywhere
- ✅ **Typed** - Uses `Influencer[]` type (ensures data structure)
- ✅ **Static** - Data doesn't change (unless you edit the file)
- ✅ **Complete** - Each influencer has all required fields

**Why it works:**
- TypeScript ensures each object matches the `Influencer` interface
- Array format makes it easy to filter and search
- Exported so other files can import it

---

### 2. `types/influencer.ts` - The Data Structure

**What it is:**
- TypeScript interface that defines what an influencer object looks like
- Ensures type safety throughout the app

**What it contains:**
```typescript
export interface Influencer {
  id: string
  name: string
  username: string
  platform: 'Instagram' | 'TikTok' | 'YouTube' | 'Twitter' | 'LinkedIn'
  profileImage: string
  followerCount: number
  engagementRate: number
  // ... all other fields with their types
}
```

**Key Points:**
- ✅ **Type Safety** - Prevents errors (e.g., can't use `followerCount` as string)
- ✅ **Autocomplete** - IDE knows what fields exist
- ✅ **Documentation** - Shows what data structure is expected
- ✅ **Validation** - TypeScript catches mismatches at compile time

**Why it works:**
- Mock data must match this structure (TypeScript enforces it)
- Components know what properties to expect
- Prevents bugs from typos or wrong data types

---

### 3. `lib/api/influencerService.ts` - The Business Logic

**What it is:**
- Service layer that handles filtering and searching mock data
- Abstracts the data source (can switch between mock/real data)

**Key Functions:**

#### A. `getAllInfluencers()`
```typescript
export async function getAllInfluencers(config) {
  if (useMockData) {
    return mockInfluencers  // Returns all 8 influencers
  }
  return []
}
```

**What it does:**
- Returns all mock influencers when no search query
- Used for initial page load
- Simple: just returns the array

#### B. `filterMockInfluencers()`
```typescript
function filterMockInfluencers(query: string, filters?: any) {
  let results = [...mockInfluencers]  // Copy array
  
  // Apply text search
  if (query) {
    results = results.filter(influencer => 
      influencer.name.includes(query) ||
      influencer.username.includes(query) ||
      influencer.bio.includes(query)
    )
  }
  
  // Apply filters
  if (filters) {
    results = applyFilters(results, filters)
  }
  
  return results
}
```

**What it does:**
1. **Copies the array** - `[...mockInfluencers]` creates a new array (doesn't modify original)
2. **Text search** - Filters by name, username, or bio
3. **Applies filters** - Calls `applyFilters()` function
4. **Returns results** - Filtered array

**Why it works:**
- Uses JavaScript `filter()` method (built-in array function)
- Case-insensitive search (converts to lowercase)
- Preserves original data (doesn't modify `mockInfluencers`)

#### C. `applyFilters()`
```typescript
function applyFilters(influencers: Influencer[], filters: any) {
  return influencers.filter((influencer) => {
    // Platform filter
    if (filters.platform && influencer.platform !== filters.platform) {
      return false  // Exclude this influencer
    }
    
    // Follower count filter
    if (filters.minFollowers && influencer.followerCount < filters.minFollowers) {
      return false
    }
    
    // ... more filters
    
    return true  // Include this influencer
  })
}
```

**What it does:**
- Checks each influencer against all active filters
- Returns `false` to exclude, `true` to include
- Uses logical AND (all filters must pass)

**Filter Logic:**
- **Platform**: Exact match (`===`)
- **Followers**: Numeric comparison (`>=` or `<=`)
- **Engagement Rate**: Numeric comparison (`>=`)
- **Category**: Array includes check (`.includes()`)
- **Price**: Numeric comparison (`<=`)

---

### 4. `app/api/influencers/route.ts` - The API Endpoint

**What it is:**
- Next.js API route (server-side endpoint)
- Receives HTTP requests and returns JSON

**What it does:**

```typescript
export async function GET(request: NextRequest) {
  // 1. Get parameters from URL
  const query = searchParams.get('query') || ''
  const useYouTube = searchParams.get('useYouTube') === 'true'
  
  // 2. Build filters object
  const filters = {
    platform: searchParams.get('platform'),
    minFollowers: parseInt(searchParams.get('minFollowers')),
    // ... etc
  }
  
  // 3. Decide data source
  const config = {
    useMockData: !useYouTube,  // If not YouTube, use mock
    useYouTubeAPI: useYouTube
  }
  
  // 4. Get influencers
  if (query.trim()) {
    influencers = await searchInfluencers(query, filters, config)
  } else {
    influencers = await getAllInfluencers(config)
  }
  
  // 5. Return JSON
  return NextResponse.json({
    success: true,
    data: influencers,
    source: 'mock'
  })
}
```

**Key Points:**
- ✅ **Server-side** - Runs on server, not browser
- ✅ **Handles requests** - GET requests from frontend
- ✅ **Parses parameters** - Extracts query string parameters
- ✅ **Calls service layer** - Delegates to `influencerService.ts`
- ✅ **Returns JSON** - Standard API response format

**Why it works:**
- Next.js automatically creates API routes from files in `app/api/`
- `GET` function handles GET requests
- `NextResponse.json()` sends JSON response

---

### 5. `app/page.tsx` - The Frontend

**What it is:**
- React component that displays the UI
- Handles user interactions and displays results

**Key Parts:**

#### A. State Management
```typescript
const [searchQuery, setSearchQuery] = useState('')
const [filters, setFilters] = useState<SearchFilters>({})
const [influencers, setInfluencers] = useState<Influencer[]>([])
const [loading, setLoading] = useState(false)
const [useYouTubeAPI, setUseYouTubeAPI] = useState(false)
```

**What it does:**
- `searchQuery` - What user typed in search box
- `filters` - Active filter settings
- `influencers` - Array of influencers to display
- `loading` - Whether data is being fetched
- `useYouTubeAPI` - Which data source to use

#### B. Fetching Data
```typescript
useEffect(() => {
  fetchInfluencers()
}, [debouncedQuery, filters, useYouTubeAPI])

async function fetchInfluencers() {
  setLoading(true)
  
  // Build URL with parameters
  const params = new URLSearchParams()
  params.append('query', debouncedQuery)
  params.append('useYouTube', useYouTubeAPI.toString())
  // ... add filters
  
  // Call API
  const response = await fetch(`/api/influencers?${params}`)
  const result = await response.json()
  
  // Update state
  setInfluencers(result.data)
  setLoading(false)
}
```

**What it does:**
1. **useEffect** - Runs when dependencies change
2. **fetchInfluencers()** - Makes API call
3. **URLSearchParams** - Builds query string
4. **fetch()** - Calls API endpoint
5. **setInfluencers()** - Updates state with results

#### C. Displaying Results
```typescript
{influencers.map((influencer) => (
  <InfluencerCard key={influencer.id} influencer={influencer} />
))}
```

**What it does:**
- Maps over `influencers` array
- Renders `InfluencerCard` component for each
- Uses `id` as React key (for performance)

---

## How Filtering Works

### Example: Filter by Platform = "Instagram"

1. **User selects "Instagram"** in filter dropdown
2. **Frontend updates state**: `filters.platform = "Instagram"`
3. **useEffect triggers** → Calls `fetchInfluencers()`
4. **API receives**: `?platform=Instagram&useYouTube=false`
5. **Service layer calls**: `applyFilters(influencers, { platform: "Instagram" })`
6. **Filter function checks each influencer**:
   ```typescript
   influencer.platform !== "Instagram"  // If true, exclude
   ```
7. **Returns only Instagram influencers** (3 out of 8)
8. **Frontend displays** filtered results

### Example: Multiple Filters

**User sets:**
- Platform: Instagram
- Min Followers: 200,000
- Max Price: $2,500

**Filter logic:**
```typescript
// Each influencer must pass ALL filters:
influencer.platform === "Instagram" AND
influencer.followerCount >= 200000 AND
influencer.estimatedPrice <= 2500
```

**Result:** Only influencers matching ALL criteria are shown

---

## How Search Works

### Example: Search for "tech"

1. **User types "tech"** in search box
2. **Debounce waits 500ms** (prevents too many calls)
3. **Frontend calls API**: `?query=tech&useYouTube=false`
4. **Service layer calls**: `filterMockInfluencers("tech")`
5. **Search function checks each influencer**:
   ```typescript
   // Case-insensitive search
   "Sarah Chen".toLowerCase().includes("tech")  // false
   "@sarahchen".toLowerCase().includes("tech")  // false
   "Tech enthusiast | Product reviews".toLowerCase().includes("tech")  // true ✅
   ```
6. **Returns matching influencers** (Sarah Chen, David Kim)
7. **Frontend displays** search results

### Search Fields Checked:
- ✅ `influencer.name`
- ✅ `influencer.username`
- ✅ `influencer.bio`

### Case-Insensitive:
- "TECH" matches "tech"
- "Tech" matches "tech"
- "TECH" matches "Tech"

---

## Type Safety

### How TypeScript Helps:

#### 1. **Compile-Time Errors**
```typescript
// ❌ This would cause an error:
const influencer: Influencer = {
  followerCount: "125000"  // Error: should be number, not string
}

// ✅ This is correct:
const influencer: Influencer = {
  followerCount: 125000  // Correct: number type
}
```

#### 2. **Autocomplete**
```typescript
influencer.  // IDE shows: name, username, platform, followerCount, etc.
```

#### 3. **Refactoring Safety**
If you change the `Influencer` interface, TypeScript shows all places that need updating.

---

## Visual Representation

### Data Structure:
```
mockInfluencers (Array)
├── [0] Influencer Object
│   ├── id: "1"
│   ├── name: "Sarah Chen"
│   ├── platform: "Instagram"
│   └── ... (all other fields)
├── [1] Influencer Object
│   └── ...
└── [7] Influencer Object
    └── ...
```

### Filter Process:
```
All 8 Influencers
    ↓
[Filter: Platform = Instagram]
    ↓
3 Instagram Influencers
    ↓
[Filter: Min Followers = 200000]
    ↓
2 Influencers (Sarah Chen, David Kim)
    ↓
Display Results
```

### Search Process:
```
All 8 Influencers
    ↓
[Search: "tech"]
    ↓
Check each influencer's name/username/bio
    ↓
2 Matches (Sarah Chen, David Kim)
    ↓
Display Results
```

---

## Key Concepts Explained

### 1. **Array Spread Operator** (`[...mockInfluencers]`)
```typescript
let results = [...mockInfluencers]
```
**Why:** Creates a copy, so original data isn't modified

### 2. **Array.filter() Method**
```typescript
results.filter(influencer => condition)
```
**Why:** Returns new array with only matching items

### 3. **Case-Insensitive Search**
```typescript
query.toLowerCase().includes(searchTerm.toLowerCase())
```
**Why:** "Tech" should match "tech"

### 4. **Optional Chaining** (`filters?.platform`)
```typescript
if (filters.platform && ...)
```
**Why:** Only filter if filter is set

### 5. **Type Assertions**
```typescript
const filters: any = {}
```
**Why:** Allows flexible filter object (could be improved with proper typing)

---

## Summary

**Mock data works because:**

1. ✅ **Data exists** - `mockInfluencers.ts` has 8 complete influencer objects
2. ✅ **Types defined** - `Influencer` interface ensures structure
3. ✅ **Service layer** - `influencerService.ts` handles filtering/searching
4. ✅ **API endpoint** - `/api/influencers` serves the data
5. ✅ **Frontend** - `page.tsx` displays results

**The flow:**
```
Data → Service → API → Frontend → Display
```

**Everything is:**
- ✅ **Typed** - TypeScript ensures correctness
- ✅ **Modular** - Each file has a specific purpose
- ✅ **Reusable** - Can switch between mock/real data easily
- ✅ **Testable** - Each function can be tested independently

---

## Quick Reference

| Component | File | Purpose |
|-----------|------|---------|
| Data | `data/mockInfluencers.ts` | Stores the 8 influencer objects |
| Types | `types/influencer.ts` | Defines data structure |
| Logic | `lib/api/influencerService.ts` | Filters and searches data |
| API | `app/api/influencers/route.ts` | Server endpoint |
| UI | `app/page.tsx` | Displays results |

---

That's everything that makes mock data work! 🎉

