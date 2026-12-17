# Kids wear storefront (React + Vite)

A responsive kids' clothing storefront built with React 19, React Router 7 and Vite 8.
Its layout, section order, typography and spacing follow the thetaffy.in storefront, with its own placeholder brand
(`src/config/brand.js`) and licensed replacement photos and video (Pexels and Unsplash).
It covers the homepage and all shopping pages: collections, product details, cart, search, wishlist, checkout,
demo login/account area and the information pages.

Design reference: `docs/DESIGN-SPEC.md`. Plan: `docs/PLAN.md`. Image and video slots: `docs/IMAGES.md`.

## Features
- **Homepage** (reference layout): announcement bar, two-row desktop header with hover mega menus, mobile drawer and
  search overlay; hero video, product carousels, category and collection tiles, banners, image panels, trust badges,
  reviews, community block and footer.
- **Collections** (`/collections` and `/collections/:handle`): 52 demo products across categories, age groups, occasions
  and trends; search-style "All" listing with load more, a filter drawer (stock, gender, age group, price), applied
  filter chips, nine sort orders and a category strip.
- **Product page**: 2×2 desktop gallery and swipeable mobile slider, Buy 2 Get 40% Off calculator, size picker with
  sold-out sizes, quantity stepper, wishlist toggle, Buy It Now, accordions, share buttons, sample reviews, related
  products carousel, "Seasons Must Haves" tiles and a sticky mobile add-to-cart bar.
- **Cart**: slide-in cart drawer plus full cart page; quantity updates, line removal, the Buy 2 Get 40% Off discount
  and "add one more" nudges; collection tabs and recently viewed products. Cart and wishlist persist in localStorage.
- **Search** (`/search?q=`): live header overlay plus a full search results page with popular suggestions, the same
  filter drawer and sorting, load more, and empty/idle states.
- **Wishlist**: saved products grid, add-all-to-bag, empty state; heart on every product card.
- **Demo account**: login (with a one-click demo account), register, forgot password, overview, order history, order
  detail, saved addresses (add / remove / set default) behind a route guard.
- **Demo checkout**: validated contact and delivery form, prepaid or Cash on Delivery (+₹100), order summary, and a
  confirmation screen that clearly states nothing was paid or shipped. Demo orders are saved to localStorage and can
  be viewed again at `/order/:id` or under My Account.
- **Information pages**: About Us, Contact (validated form), FAQ (grouped accordions), shipping / return / privacy /
  terms policies (table of contents), size guide (girls / boys tabs), sitemap, blogs placeholder and the return portal
  (validated demo request). A custom 404 page handles unknown URLs.
- **Responsive** at desktop (≥1068px), tablet (768–1067px) and mobile (≤767px); 2 / 3 / 4-column product grids.
- Every photo loads from the Pexels/Unsplash CDN at the slot's exact crop, with a local fallback in `public/`.

## Pages and routes
| Route | Page |
|---|---|
| `/` | Homepage (unchanged reference layout) |
| `/collections`, `/collections/:handle` | Collections index and collection listing |
| `/products/:handle` | Product details |
| `/search?q=...` | Search results |
| `/cart`, `/wishlist` | Cart page and wishlist |
| `/checkout`, `/order/:id` | Demo checkout and read-only order confirmation |
| `/account/login`, `/account/register`, `/account/forgot` | Demo authentication |
| `/account`, `/account/orders`, `/account/orders/:id`, `/account/addresses` | Demo account (requires login) |
| `/pages/about-us`, `/pages/contact`, `/pages/faq`, `/pages/size-guide`, `/pages/sitemap`, `/pages/blogs`, `/pages/return` | Information pages |
| `/pages/shipping-policy`, `/pages/return-and-exchange-policy`, `/pages/privacy-policy`, `/pages/terms-and-conditions` | Policies |
| anything else | Custom 404 page |

Aliases are kept for reference URLs: `/pages/about`, `/pages/frequently-asked-questions`,
`/pages/terms-and-conditions-page`.

## Demo credentials and browser storage
Everything user-specific is a front-end demonstration stored in this browser only.

| Item | Value |
|---|---|
| Demo account | `demo@yourbrand.example` / `demo1234` (or press **Use demo account** on the login page) |
| Cart / recently viewed | `kidswear.cart.v1`, `kidswear.recent.v1` |
| Wishlist | `kidswear.wishlist.v1` |
| Demo accounts / session | `kidswear.accounts.v1`, `kidswear.session.v1` |
| Demo orders / addresses | `kidswear.orders.v1`, `kidswear.addresses.v1` |

The **Buy 2 Get 40% Off** rule is a working front-end promotion: units in the cart are paired (most expensive first)
and the cheaper unit in each pair gets 40% off (`src/lib/cart.js`).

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
| `npm run test:layout` | Homepage layout check at 1440 / 1024 / 768 / 375 (needs `npm run preview` running) |
| `npm run test:home` | Homepage interaction checks (needs `npm run preview` running) |
| `npm run test:inner` | Inner-page crawl (375 / 430 / 768 / 1024 / 1440) and shopping interaction checks (needs `npm run preview` running) |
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
| Info pages: about, FAQ, policies, size guide, blogs, return reasons | `src/data/content/info.js` |
| Menu tree | `src/data/navigation/navigation.js` |
| Demo products | `src/data/products/products.js` (36 reference-derived products from `catalog-source.json`, plus 16 invented demo products in `catalog-extra.json`) |
| Collections, tiles and category strips | `src/data/products/collections.js` |
| Sample reviews (demo only) | `src/data/testimonials/product-reviews.js`, `reviews.js` |
| Price and date format, URL slugs | `src/utils/format.js`, `src/utils/slug.js` |
| Cart, filtering/sorting, validation, redirect helpers | `src/lib/cart.js`, `src/lib/shop.js`, `src/lib/validate.js`, `src/lib/redirect.js` |
| Colours, fonts, spacing | `src/styles/tokens.css` (shared form styles in `src/styles/forms.module.css`) |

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
  app/                    main.jsx (entry), App.jsx (routes), RequireAuth.jsx, layout/SiteLayout.jsx
    pages/                Home + collection, product, cart, search, wishlist, checkout, auth,
                          account, info pages, 404 (each with a CSS module where needed)
  components/
    layout/               announcement bar, header, mobile drawer, search, footer
    sections/             homepage sections (hero, carousels, tiles, banners, reviews…)
    shop/                 ProductGrid, CartDrawer, ShopFilters, ShopToolbar, CategoryStrip, ProductReviews
    account/              AccountNav
    ui/                   Button, Breadcrumbs, Accordion, QuantityInput, SideDrawer, ProductCard,
                          SectionHeader, Logo
    media/                Img (CDN photo with local fallback)
  config/                 brand.js
  context/                CartContext, WishlistContext, AccountContext (localStorage demo state)
  data/                   content/, media/, navigation/, products/, testimonials/
  hooks/                  useLockBody, usePageTitle
  lib/                    cart, shop, validate, redirect, persisted (safe localStorage)
  styles/                 tokens.css, global.css, forms.module.css
  utils/                  format, slug
tests/                    Playwright layout, homepage and inner-page checks (+ launch.mjs helper)
```

## Demo-only (needs a backend)
This is a front-end demonstration. The following are simulated in the browser with localStorage and are clearly
labelled as demos in the UI:

- **Authentication**: accounts, sessions and the weak password hash are not secure; there is no server, email
  verification or password reset email.
- **Checkout & payment**: no payment details are collected or charged, no payment gateway is connected, and no order
  is sent anywhere or shipped. Cash on Delivery only adds the ₹100 demo shipping fee.
- **Orders & addresses**: saved in this browser only; they do not sync across devices.
- **Contact form, return portal and newsletter**: validate input and show a demo confirmation; nothing is sent.
- **Stock, prices, reviews and blogs**: come from static demo data, not a live catalogue or CMS.

A real backend would replace `AccountContext`, `CartContext` persistence (or keep the cart local), the checkout
submit handler and the contact/return handlers with API calls — the page and validation logic can stay as is.

## Images and video
- **Live media:** every slot shows a licensed Pexels or Unsplash photo, and the hero shows a Pexels video. They're served straight from those CDNs, cropped to each slot. The list is in `src/data/media/media.js`, and every source is linked in `docs/IMAGES.md`.
- **Fallback:** if a remote file fails to load, the local file at the same path in `public/` shows instead. Nothing is ever left empty.
- **Your own photo:** save it at the slot's local path, then delete that slot's entry in `src/data/media/media.js`.
- **Saving the licensed photos locally instead:** run `$env:PEXELS_API_KEY="your_key"; npm run assets:fetch` in Windows PowerShell (see `.env.example`).

## Tests (Playwright + Chrome)
With `npm run preview` running:
```bash
npm run test:layout   # homepage: 1440 / 1024 / 768 / 375 sizes, overflow, broken images, console errors, screenshots
npm run test:home     # homepage: dropdowns, drawer, search, carousels, wishlist persistence, footer
npm run test:inner    # inner pages at 375 / 430 / 768 / 1024 / 1440 + filters, sorting, PDP, cart,
                      # wishlist, search, demo auth/account/checkout, contact, returns, policies, 404
```
The layout and interaction checks also verify alt text, image sizes (no layout shift), lazy loading and the hero
video's attributes. `tests/launch.mjs` uses the bundled Playwright Chromium, then system Chrome/Chromium, then the
installed Chrome channel. If none is available, run `npx playwright install chromium` once.
Set `MEDIA=offline` to prove every slot falls back to its local file, or `MEDIA=mock` on a machine without internet.

## Deployment
`npm run build` produces a static site in `dist/`. The app uses browser routing, so on a static host send unknown
paths to `index.html` (for example a rewrite rule on Netlify or Vercel). Otherwise links such as `/collections/girls`
or `/products/<handle>` return 404 when opened directly.

`vercel.json` only sanitises the Vercel build environment: it unsets `npm_config_cache_dir` and its upper-case/dash
spellings (`NPM_CONFIG_CACHE_DIR`, `npm_config_cache-dir`, `NPM_CONFIG_CACHE-DIR`) before the install and build
commands. Vercel's public documentation does not describe this variable, but build-environment dumps reported by Vercel
users show its builders setting it to `/vercel/path0/.vercel/cache/pnpm` (their pnpm cache path); current npm treats it
as the unknown config key `cache-dir` and warns twice per deployment (install and build). The commands mirror Vercel's
defaults (`npm install --no-audit`, `npm run build`), so framework detection and the `dist` output are unchanged. This
repo itself has no `.npmrc` and no `cache-dir` setting. If Vercel stops setting the variable, `vercel.json` can be
deleted with no other change. Do not "fix" this with a project `.npmrc` `cache=` entry — npm still warns about the
unknown env key.

## Media licences
Photos and video come from Pexels and Unsplash under their free licences; each source is listed in `docs/IMAGES.md`.
No images, video or logo from thetaffy.in are included.
