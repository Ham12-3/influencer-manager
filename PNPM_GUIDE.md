# Using pnpm with This Project

This project uses **pnpm** as the package manager. pnpm is faster, more efficient, and uses less disk space than npm.

## Why pnpm?

- ⚡ **Faster** - Parallel downloads and better caching
- 💾 **Disk efficient** - Uses hard links, saves disk space
- 🔒 **Strict** - Better dependency resolution, prevents phantom dependencies
- 📦 **Monorepo support** - Great for large projects

## Installation

### Install pnpm globally:

```bash
npm install -g pnpm
```

Or using other methods:
- **Using Homebrew** (macOS): `brew install pnpm`
- **Using Scoop** (Windows): `scoop install pnpm`
- **Using curl**: `curl -fsSL https://get.pnpm.io/install.sh | sh -`

### Verify installation:

```bash
pnpm --version
```

## Common Commands

### Install dependencies:
```bash
pnpm install
# or simply
pnpm i
```

### Add a new package:
```bash
pnpm add <package-name>
```

### Add a dev dependency:
```bash
pnpm add -D <package-name>
```

### Remove a package:
```bash
pnpm remove <package-name>
```

### Update dependencies:
```bash
pnpm update
```

### Run scripts (same as npm):
```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run linter
```

## Project-Specific Commands

Based on `package.json`:

```bash
# Development
pnpm dev          # Start Next.js dev server (http://localhost:3000)

# Production
pnpm build        # Build the application
pnpm start        # Start production server

# Code Quality
pnpm lint         # Run ESLint
```

## First Time Setup

1. **Install pnpm** (if not already installed):
   ```bash
   npm install -g pnpm
   ```

2. **Install project dependencies**:
   ```bash
   pnpm install
   ```

3. **Set up environment variables**:
   - Create `.env.local` file
   - Add your YouTube API key:
     ```
     NEXT_PUBLIC_YOUTUBE_API_KEY=your_api_key_here
     ```

4. **Start development server**:
   ```bash
   pnpm dev
   ```

## pnpm vs npm Commands

| npm | pnpm | Description |
|-----|------|-------------|
| `npm install` | `pnpm install` | Install dependencies |
| `npm install <pkg>` | `pnpm add <pkg>` | Add package |
| `npm install -D <pkg>` | `pnpm add -D <pkg>` | Add dev dependency |
| `npm uninstall <pkg>` | `pnpm remove <pkg>` | Remove package |
| `npm update` | `pnpm update` | Update packages |
| `npm run <script>` | `pnpm <script>` | Run script |
| `npm run dev` | `pnpm dev` | Run dev script |

## pnpm Features Used in This Project

### 1. `.npmrc` Configuration
The project includes `.npmrc` with:
- `auto-install-peers=true` - Automatically installs peer dependencies
- `strict-peer-dependencies=false` - More flexible peer dependency handling

### 2. Lock File
- `pnpm-lock.yaml` - Lock file (should be committed to git)
- Ensures consistent installs across machines

### 3. Store Location
pnpm uses a global store (usually `~/.pnpm-store` on Unix, `%LOCALAPPDATA%/pnpm/store` on Windows)
- Saves disk space by sharing packages across projects
- Faster installs due to caching

## Troubleshooting

### Issue: "pnpm: command not found"

**Solution:**
```bash
npm install -g pnpm
```

### Issue: "ERR_PNPM_NO_MATCHING_VERSION"

**Solution:**
- Check your Node.js version (should be 18+)
- Try: `pnpm install --force`

### Issue: "Lock file out of sync"

**Solution:**
```bash
# Remove node_modules and lock file
rm -rf node_modules pnpm-lock.yaml

# Reinstall
pnpm install
```

### Issue: "Peer dependency warnings"

**Solution:**
- Usually safe to ignore
- Or update the packages causing warnings
- Check `.npmrc` settings

## Migration from npm

If you were using npm before:

1. **Remove npm lock file** (if exists):
   ```bash
   rm package-lock.json
   ```

2. **Remove node_modules**:
   ```bash
   rm -rf node_modules
   ```

3. **Install with pnpm**:
   ```bash
   pnpm install
   ```

4. **Commit pnpm-lock.yaml**:
   ```bash
   git add pnpm-lock.yaml
   git commit -m "Switch to pnpm"
   ```

## CI/CD with pnpm

If you're using CI/CD, make sure to:

1. **Install pnpm** in your CI:
   ```yaml
   # GitHub Actions example
   - uses: pnpm/action-setup@v2
     with:
       version: 8
   ```

2. **Use pnpm commands**:
   ```yaml
   - run: pnpm install
   - run: pnpm build
   ```

## Additional Resources

- **pnpm Documentation**: https://pnpm.io/
- **pnpm GitHub**: https://github.com/pnpm/pnpm
- **Migration Guide**: https://pnpm.io/migration

---

**That's it!** You're now using pnpm. 🚀

