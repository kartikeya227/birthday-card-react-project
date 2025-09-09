## Deployment guide (CRA 5 + Tailwind + Netlify)

### Overview
Create React App (CRA 5), React 18, Tailwind via PostCSS. This doc covers: building, optimizing bundle size, and deploying to Netlify reliably (with SPA routing and caching).

## Prerequisites
- Node LTS 18.x and npm 9.x recommended
- Clean install of dependencies
- Netlify account (for Git-based or CLI deploy)

### Check versions
```bash
node -v
npm -v
```

## Install and build
```bash
# from project root
npm ci            # faster, reproducible install (preferred)
# or: npm install

# optional: shrink bundle by removing sourcemaps in production
export GENERATE_SOURCEMAP=false

npm run build     # outputs to ./build
```

### Local preview of production build
```bash
npx serve -s build
# open the shown http://localhost:3000
```

## Build optimization tips
- Set `GENERATE_SOURCEMAP=false` for smaller artifacts (as shown above).
- CRA already code-splits vendor/runtime; keep imports route-level where possible.
- Tailwind under CRA 5 uses PostCSS and purges unused classes in production automatically when configured. Ensure `postcss.config.js` contains:
```js
module.exports = { plugins: [require('tailwindcss'), require('autoprefixer')] };
```
- Avoid `@tailwindcss/postcss` with CRA 5; use the standard `tailwindcss` + `autoprefixer` plugins as above.
- Analyze bundle when needed:
```bash
npm i -D source-map-explorer
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

## Netlify deployment

### Required files already in project
- `public/_redirects` for SPA routing:
```
/*  /index.html  200
```
- `netlify.toml` for build + caching headers. Example reference (ensure it exists/aligns):
```toml
[build]
  command = "npm run build"
  publish = "build"

[build.environment]
  NODE_VERSION = "18"

[[headers]]
  for = "/images/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/static/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### Option A: Git-based deploy (recommended)
1) Push code to GitHub/GitLab/Bitbucket.
2) In Netlify: New site from Git → connect repo.
3) Set:
   - Build command: `npm run build`
   - Publish directory: `build`
   - Node version: set to 18 under Environment (or keep in `netlify.toml` as above)
4) Deploy. Netlify will install, build, and publish automatically on every push.

### Option B: Netlify CLI (from your machine)
```bash
npm i -g netlify-cli
netlify login
netlify init            # or netlify sites:create
netlify deploy --build  # preview
netlify deploy --prod --build
```

### Option C: Drag-and-drop
1) Run `npm run build`.
2) Drag the `build` folder into `https://app.netlify.com/drop`.

## Post-deploy checklist
- Landing loads without errors; navigation works end-to-end.
- SPA routing works on deep links/refresh (no 404), thanks to `public/_redirects`.
- Timeline bar visible with milestone chips up to the reached step.
- Typewriter text wraps correctly; no overflow; caret hides when done.
- Motion respects `prefers-reduced-motion`.
- Lighthouse Performance/Best Practices/Accessibility checks are acceptable.

## Troubleshooting
### Tailwind/PostCSS error: "trying to use tailwindcss directly as a PostCSS plugin"
- Use CRA-compatible PostCSS config:
```js
// postcss.config.js
module.exports = { plugins: [require('tailwindcss'), require('autoprefixer')] };
```
- Do not use `@tailwindcss/postcss` in CRA 5.

### React/CRA version mismatch
- Ensure:
  - `react@18.x`, `react-dom@18.x`
  - `react-scripts@5.0.1`

### SPA 404 on refresh / deep links
- Ensure `public/_redirects` contains `/* /index.html 200` (exactly) and is being published.

### ESM only modules
- For packages like `cursor-effects`, use ESM import:
```js
import { fairyDustCursor } from 'cursor-effects';
```

### Netlify build image Node version
- If builds fail due to Node version, set Node 18 in Site settings → Build & deploy → Environment or in `netlify.toml` under `[build.environment]`.

## Optional enhancements
- Add a custom domain and HTTPS (Netlify: Domain management → Add domain).
- Enable Netlify Analytics for traffic insights.
- Add deploy previews for PRs (default with Git-based deploys).

## Rollback
- In Netlify → Deploys, click a previous successful deploy → "Publish deploy" to roll back instantly.

## Summary commands
```bash
npm ci
export GENERATE_SOURCEMAP=false   # optional, smaller build
npm run build
npx serve -s build                # preview locally
# Netlify CLI deploy
netlify deploy --prod --build
```


