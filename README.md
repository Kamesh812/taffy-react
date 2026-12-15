# Kids wear storefront (React + Vite)

A responsive kids' clothing storefront homepage built with React 19, React Router 7 and Vite 8.
Its layout, section order, typography and spacing follow the thetaffy.in storefront, with its own placeholder brand
(`src/config/brand.js`) and licensed replacement photos and video (Pexels and Unsplash).

Design reference: `docs/DESIGN-SPEC.md`. Plan: `docs/PLAN.md`. Image and video slots: `docs/IMAGES.md`.

## Features
- Announcement bar, two-row desktop header with hover mega menus, mobile drawer and search overlay
- Hero video, product carousels, category and collection tiles, banners, image panels, trust badges, reviews, community block, footer
- Wishlist and cart counts saved in the browser (localStorage)
- Responsive at desktop (≥1068px), tablet (768–1067px) and mobile (≤767px)
- Every photo loads from the Pexels/Unsplash CDN at the slot's exact crop, with a local fallback in `public/`

## Requirements
- **Node.js 20.19+ or 22.12+** (required by Vite 8) and npm
- Google Chrome or Chromium, only for the Playwright tests

## Tech stack
| Package | Purpose |
|---|---|
| `react`, `react-dom` 19 | UI |
| `react-router-dom` 7 | Routing |
| `lucide-react` | Icons |
| `@fontsource/syne`, `@fontsource/poppins`, `@fontsource/anton` | Self-hosted fonts |
| `vite` 8, `@vitejs/plugin-react` | Dev server and build (dev) |
| `oxlint` | Lint (dev) |
| `@playwright/test` | Browser tests (dev) |
| `sharp` | Image cropping in the asset scripts (dev) |

Exact versions are pinned in `package-lock.json`.

## Setup and run
```bash
git clone https://github.com/Kamesh812/kids-website.git
cd kids-website
npm install        # or `npm ci` for an exact install from package-lock.json
npm run dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server (http://localhost:5173) |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the build at http://localhost:4173 |
| `npm run lint` | Lint with oxlint |
| `npm run test:layout` | Playwright layout check at 1440 / 1024 / 768 / 375 (needs `npm run preview` running) |
| `npm run test:home` | Playwright interaction checks (needs `npm run preview` running) |
| `npm run assets:fetch` | Save the licensed Pexels photos locally (needs `PEXELS_API_KEY`, see `.env.example`) |
| `npm run assets:placeholders` | Regenerate the local placeholder images from the manifest |
| `npm run assets:doc` | Regenerate `docs/IMAGES.md` |

No environment variables are needed to run or build the site.

## Where things live
| What | File |
|---|---|
| Brand name, logo, contact details, community link, stats | `src/config/brand.js` |
| Every image and video path | `src/data/media/images.js` (mirrors `scripts/assets.manifest.json`) |
| Licensed CDN photos and the hero video | `src/data/media/media.js` |
| Homepage wording and section content | `src/data/content/home.js` |
| Menu tree | `src/data/navigation/navigation.js` |
| Demo products | `src/data/products/products.js` (names and prices from `src/data/products/catalog-source.json`) |
| Sample reviews (demo only) | `src/data/testimonials/reviews.js` |
| Price format, URL slugs | `src/utils/format.js`, `src/utils/slug.js` |
| Colours, fonts, spacing | `src/styles/tokens.css` |

## Folder structure
```
docs/                     DESIGN-SPEC.md, PLAN.md, IMAGES.md (generated)
public/
  icons/                  favicon.svg
  images/
    logo/                 your logo file (optional; text wordmark until then)
    hero/                 hero video posters (desktop, mobile)
    products/             4 images per product (144)
    categories/girls|boys category tiles
    collections/trends|occasions
    general/              full-width banners and tall image panels
  videos/hero/            hero.mp4 (local fallback)
scripts/                  asset manifest, placeholder/fetch scripts, IMAGES.md generator
src/
  app/                    main.jsx (entry), App.jsx (routes), layout/SiteLayout.jsx, pages/
  components/
    layout/               announcement bar, header, mobile drawer, search, footer
    sections/             homepage sections (hero, carousels, tiles, banners, reviews…)
    ui/                   logo, section header, product card
    media/                Img (CDN photo with local fallback)
  config/                 brand.js
  context/                cart and wishlist state
  data/                   content/, media/, navigation/, products/, testimonials/
  hooks/                  useLockBody
  lib/                    persisted (safe localStorage)
  styles/                 tokens.css, global.css
  utils/                  format, slug
tests/                    Playwright layout and interaction checks
```

## Images and video
- **Live media:** every slot shows a licensed Pexels or Unsplash photo, and the hero shows a Pexels video. They're served straight from those CDNs, cropped to each slot. The list is in `src/data/media/media.js`, and every source is linked in `docs/IMAGES.md`.
- **Fallback:** if a remote file fails to load, the local file at the same path in `public/` shows instead. Nothing is ever left empty.
- **Your own photo:** save it at the slot's local path, then delete that slot's entry in `src/data/media/media.js`.
- **Saving the licensed photos locally instead:** run `$env:PEXELS_API_KEY="your_key"; npm run assets:fetch` in Windows PowerShell (see `.env.example`).

## Tests (Playwright + Chrome)
With `npm run preview` running:
```bash
npm run test:layout   # 1440 / 1024 / 768 / 375: sizes, overflow, broken images, console errors, screenshots
npm run test:home     # dropdowns, drawer, search, carousels, wishlist persistence, footer
```
These also check alt text, image sizes (no layout shift), lazy loading and the hero video's attributes.
Set `MEDIA=offline` to prove every slot falls back to its local file, or `MEDIA=mock` on a machine without internet.
If Playwright can't find Chrome, run `npx playwright install chromium` once.

## Deployment
`npm run build` produces a static site in `dist/`. The app uses browser routing, so on a static host send unknown
paths to `index.html` (for example a rewrite rule on Netlify or Vercel). Otherwise links such as `/collections/girls`
return 404 when opened directly.

## Demo-only (needs a backend)
Login, checkout and payment, orders, returns portal, review submission and live stock are not real.
Cart and wishlist are saved in the browser (localStorage) only.
Inner pages (collections, product pages, cart page) show a "coming soon" page until they are built.

## Media licences
Photos and video come from Pexels and Unsplash under their free licences; each source is listed in `docs/IMAGES.md`.
No images, video or logo from thetaffy.in are included.
