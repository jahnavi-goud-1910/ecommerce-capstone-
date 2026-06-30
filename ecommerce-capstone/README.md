# CapstoneShop — Web Development Capstone Project

A modular, production-ready e-commerce product catalog built with React + Vite. This project demonstrates a complete frontend architecture, client-side routing, performance optimization, and deployment readiness for modern static hosting platforms.

## Live Demo
> After deploying (steps below), put your live URL here, e.g.
> `https://capstoneshop.vercel.app`

## Architecture

```
src/
├── components/        # Reusable, presentational components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   └── Spinner.jsx
├── pages/              # Route-level views (each lazy-loaded)
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetail.jsx
│   ├── Cart.jsx
│   ├── About.jsx
│   └── NotFound.jsx
├── context/
│   └── CartContext.jsx # Global cart state (useReducer + Context + localStorage)
├── data/
│   └── products.js     # Mock product "API" data layer
├── styles/
│   └── main.css         # Design system / global styles
├── App.jsx              # Route definitions
└── main.jsx              # App entry point: Router + CartProvider
```

This separation (components / pages / context / data / styles) keeps the app modular: UI pieces are reusable, page logic is isolated per route, and global state lives in one predictable place.

## Key Features

### 1. Modular Frontend Architecture
- Clear separation between presentational components (`components/`), route views (`pages/`), state (`context/`), and data (`data/`).
- Cart state is managed with `useReducer` + Context, persisted to `localStorage`, and consumed anywhere via the `useCart()` hook — no prop drilling.

### 2. Client-Side Routing
- `react-router-dom` v6 (`BrowserRouter`) powers navigation: `/`, `/products`, `/product/:id`, `/cart`, `/about`, plus a catch-all 404.
- Active link styling via `NavLink`.
- Dynamic route params (`/product/:id`) drive the product detail page.
- Routes are **lazy-loaded** with `React.lazy` + `Suspense`, so each page ships as its own JS chunk and is only downloaded when visited.

### 3. Performance Optimization
- **Code-splitting**: route-based lazy loading (see build output below — each page is a separate ~0.3–1.7 kB chunk).
- **Vendor chunking**: React/React-DOM/React-Router are bundled separately from app code so they can be cached independently by the browser.
- **Minified production build**: `vite build` minifies JS and CSS automatically.
- **Image optimization**: product images are served at a fixed, compressed width/quality via URL params and use `loading="lazy"` + explicit `width`/`height` to avoid layout shift.
- Production build output (gzip):
  ```
  dist/assets/vendor-*.js     189.63 kB → 59.65 kB gzipped
  dist/assets/index-*.js       45.64 kB → 16.31 kB gzipped
  dist/assets/Cart-*.js          1.73 kB →  0.71 kB gzipped
  dist/assets/ProductDetail-*.js 1.35 kB →  0.60 kB gzipped
  ... (each route page is its own small chunk)
  ```

### 4. Production Deployment Readiness
Config files are included for all three major static hosts so any of them works out of the box:
- `vercel.json` — SPA rewrite rule (all routes → `index.html`)
- `public/_redirects` — Netlify SPA redirect rule
- `render.yaml` — Render static site config with rewrite rule

These rewrite rules are essential for client-side routing: without them, refreshing `/products` or `/cart` directly would 404 on the host, since only `index.html` is actually served as a static file.

## Local Development

```bash
npm install
npm run dev
```
Visit `http://localhost:5173`.

## Production Build

```bash
npm run build     # outputs optimized static files to dist/
npm run preview   # serve the production build locally to sanity-check it
```

## Deploying

### Option A — Vercel (recommended, fastest)
1. Push this folder to a GitHub repository.
2. Go to https://vercel.com → **Add New Project** → import the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output directory `dist` (auto-detected).
4. Click **Deploy**. Vercel picks up `vercel.json` automatically for SPA routing.
5. You'll get a live URL like `https://your-project.vercel.app`.

_CLI alternative:_
```bash
npm i -g vercel
vercel --prod
```

### Option B — Netlify
1. Push this folder to GitHub.
2. Go to https://app.netlify.com → **Add new site** → **Import an existing project**.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy. The included `public/_redirects` file (copied into `dist/_redirects` at build time) handles SPA routing automatically.

_CLI alternative:_
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option C — Render
1. Push this folder to GitHub.
2. Go to https://dashboard.render.com → **New** → **Static Site**, connect the repo.
3. Render will read `render.yaml`: build command `npm install && npm run build`, publish path `dist`, with the SPA rewrite rule already configured.
4. Deploy — you'll get a `https://your-app.onrender.com` URL.

## Tech Stack
- React 18
- Vite (build tool & dev server)
- React Router v6
- Plain CSS (custom properties, no runtime CSS-in-JS overhead)
