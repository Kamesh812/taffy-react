# GitHub upload audit

Project: `C:\Users\Kameshwaran\ecommerce-website\taffy-react`
Repository: https://github.com/Kamesh812/kids-website (branch `main`)
Audit date: 15 Dec 2026

## 1. Summary

| Check | Result |
|---|---|
| Files in the local project (excluding `node_modules`) | 314 + this report |
| Files that belong in the repository | **249** (including this report) |
| Old duplicate copies left from the folder restructure | **66**: do not upload (section 4) |
| Files missing from the local project | **0 essential**, 1 optional (section 3) |
| Files currently in the GitHub repository | 9, of which 8 are correct and 1 should be removed |
| Files missing from the GitHub repository | **241** (section 2) |
| Broken imports, image paths, CSS `url()`s, fonts or icons | **None** |
| Empty or incomplete files | **None** |
| Lint / build / tests on a fresh clone with `npm ci` | Pass (section 5) |

The local project is complete. The problem is only on GitHub: the first upload contained the 8 root files and the
backup zip, but none of the folders (`src`, `public`, `docs`, `scripts`, `tests`).

## 2. Missing from the GitHub repository (241 files)

### Essential: the site cannot install, build or run without these
| Path | Files | Why it is required |
|---|---|---|
| `src/` | 56 | All application code: entry point (`src/app/main.jsx`, loaded by `index.html`), routes, layout, sections, UI components, data, styles. Without it `npm run build` fails immediately. |
| `public/images/products/` | 144 | Local product photos (4 per product × 36). They are the fallback whenever the Pexels/Unsplash CDN fails, and the source the tests check. |
| `public/images/` (categories, collections, general, hero) | 24 | Local fallbacks for category tiles, trend and occasion tiles, banners, panels and hero posters. |
| `public/videos/hero/hero.mp4` | 1 | Local fallback for the hero video. |
| `public/icons/favicon.svg` | 1 | Browser tab icon referenced by `index.html`. |
| `README.md`, `.gitignore` (updated) | 2 | Already on GitHub, but updated by this audit, so re-upload them to replace the old versions. |

### Recommended: needed for the project's own scripts, tests and documentation
| Path | Files | Why |
|---|---|---|
| `tests/` | 3 | `npm run test:layout` and `npm run test:home` (Playwright). |
| `scripts/` (except `crop.py`) | 6 | `npm run assets:fetch`, `assets:placeholders`, `assets:doc`; `assets.manifest.json` lists every media slot. |
| `docs/` | 3 | Design spec, plan and the image source/licence list (`IMAGES.md`), which credits every photo. |
| `public/images/logo/README.md` | 1 | Explains where to put a real logo. Git does not keep empty folders, so this file keeps the folder. |
| `GITHUB_UPLOAD_AUDIT.md` | 1 | This report. Optional; delete it after uploading if you prefer. |

### Optional
| Path | Why |
|---|---|
| `scripts/crop.py` | Old Python image-crop helper. Nothing uses it any more (`fetch-assets.mjs` crops with `sharp`). Upload it or leave it out. |

### Remove from GitHub
| Path | Why |
|---|---|
| `taffy-react-backup-2026-12-14.zip` | Your local backup (4.2 MB). It holds the old folder layout and duplicates every file. The updated `.gitignore` now ignores `*.zip`, but that does not remove a file already uploaded: delete it on GitHub (open the file → ⋯ → Delete file). |

## 3. Missing from the local project

No essential file is missing. Every relative import, every `/images/…`, `/videos/…` and `/icons/…` path, every CSS
`url()` and `@import`, and all 144 product images implied by the catalogue resolve to real files.

| Path | Status |
|---|---|
| `public/images/logo/logo.svg` | **Optional, intentionally absent.** Listed in the asset manifest as optional and mentioned only in a comment in `src/config/brand.js`. While `logo.image` is `null` the header and footer show the text wordmark. Add your own logo when you have one. No dummy file was created. |

Not counted as missing, because they are generated and must not be uploaded: `node_modules/` (`npm install`),
`dist/` (`npm run build`), `tests/screenshots/` (tests) and `scripts/.cache/` (asset script).

## 4. Old duplicate copies: do not upload (66 files)

These are the originals from before the folder restructure. Each one now exists at its new location; nothing imports
or loads them. They are still on disk because deletion needs your approval. **If you use `git add .` they will be
committed**, because `.gitignore` cannot tell them apart from real files. Either delete them first, or skip them
when uploading by hand.

- project root (3): `DESIGN-SPEC.md`, `IMAGES.md`, `PLAN.md`
- `public/` (1): `favicon.svg`
- `public/images/banners/` (2): `full-banner-mobile.jpg`, `full-banner.jpg`
- `public/images/boys/` (4): `cord-sets.jpg`, `outer-jacket.jpg`, `shirts.jpg`, `trouser.jpg`
- `public/images/girls/` (6): `bottoms.jpg`, `dresses.jpg`, `jacket.jpg`, `jumpsuits.jpg`, `tops.jpg`, `whole-look.jpg`
- `public/images/occasions/` (4): `birthday-look.jpg`, `holiday.jpg`, `playdate.jpg`, `stand-out.jpg`
- `public/images/panels/` (2): `community.jpg`, `too-cool-for-school.jpg`
- `public/images/trends/` (4): `floral-fantasy.jpg`, `resort-ready.jpg`, `sparkle-and-shine.jpg`, `y2k-retro.jpg`
- `public/videos/hero/` (2): `hero-mobile-poster.jpg`, `hero-poster.jpg`
- `src/` (2): `App.jsx`, `main.jsx`
- `src/components/brand/` (2): `Logo.jsx`, `Logo.module.css`
- `src/components/common/` (2): `Img.jsx`, `useLockBody.js`
- `src/components/home/` (20): `CollectionTiles.jsx`, `CollectionTiles.module.css`, `Community.jsx`, `Community.module.css`, `FullBanner.jsx`, `FullBanner.module.css`, `Hero.jsx`, `Hero.module.css`, `ImagePanel.jsx`, `ImagePanel.module.css`, `ProductCarousel.jsx`, `ProductCarousel.module.css`, `Reviews.jsx`, `Reviews.module.css`, `ScrollingText.jsx`, `ScrollingText.module.css`, `SectionHeader.jsx`, `SectionHeader.module.css`, `TrustBadges.jsx`, `TrustBadges.module.css`
- `src/components/product/` (2): `ProductCard.jsx`, `ProductCard.module.css`
- `src/context/` (1): `persisted.js`
- `src/data/` (7): `catalog-source.json`, `home.js`, `images.js`, `media.js`, `navigation.js`, `products.js`, `reviews.js`
- `src/pages/` (2): `ComingSoon.jsx`, `Home.jsx`

## 5. Validation

Run on a clean copy containing only the 249 upload files, installed fresh with `npm ci` (as a fresh clone would be):

| Check | Result |
|---|---|
| `npm ci` (from `package-lock.json`) | OK: 48 packages, lockfile matches `package.json` |
| Dependencies | Every imported package is declared; nothing undeclared. `@types/react` and `@types/react-dom` give editor hints only |
| `npm run lint` (oxlint) | 0 errors, 4 warnings (2 fast-refresh notes in the cart/wishlist contexts, 1 sparse array in a script, 1 unused test import), the same as before the restructure |
| Type check | Not applicable: the project is JavaScript (no TypeScript, no `tsconfig`) |
| `npm run build` | OK: JS 309.96 kB (99.02 kB gzip), CSS 29.70 kB |
| `npm run test:layout` | 1440 / 1024 / 768 / 375: no overflow, no broken images, no HTTP or console errors, on dev and preview, with the CDN mocked and blocked |
| `npm run test:home` | 17/17 passed in all four combinations |
| Local media | 170 of 170 files load and decode, including all 144 product images and the hero video |
| `.gitignore` test | `git add -A` skipped `node_modules/`, `dist/`, `.env`, `.env.local`, `*.zip`, `tests/screenshots/` and `scripts/.cache/`, and kept `.env.example` |

Requires Node.js 20.19+ or 22.12+ (Vite 8).

## 6. Changes made by this audit

| File | Change |
|---|---|
| `.gitignore` | Added `.env`, `.env.*` (keeping `.env.example`), `*.pem`, `*.zip`, Playwright output folders and `Thumbs.db` |
| `README.md` | Added a project overview, features, requirements (Node version), a dependency table, setup steps, a full command list, deployment notes and media licences. The clone command uses `Kamesh812/kids-website`. Existing content kept |
| `GITHUB_UPLOAD_AUDIT.md` | New: this report |

No source code, styles, images or design were changed. Nothing was moved, renamed or deleted.

## 7. Files ready to upload (249)

- project root (9): `.env.example`, `.gitignore`, `.oxlintrc.json`, `GITHUB_UPLOAD_AUDIT.md`, `README.md`, `index.html`, `package-lock.json`, `package.json`, `vite.config.js`
- `docs/` (3): `DESIGN-SPEC.md`, `IMAGES.md`, `PLAN.md`
- `public/icons/` (1): `favicon.svg`
- `public/images/categories/boys/` (4): `cord-sets.jpg`, `outer-jacket.jpg`, `shirts.jpg`, `trouser.jpg`
- `public/images/categories/girls/` (6): `bottoms.jpg`, `dresses.jpg`, `jacket.jpg`, `jumpsuits.jpg`, `tops.jpg`, `whole-look.jpg`
- `public/images/collections/occasions/` (4): `birthday-look.jpg`, `holiday.jpg`, `playdate.jpg`, `stand-out.jpg`
- `public/images/collections/trends/` (4): `floral-fantasy.jpg`, `resort-ready.jpg`, `sparkle-and-shine.jpg`, `y2k-retro.jpg`
- `public/images/general/` (4): `community.jpg`, `full-banner-mobile.jpg`, `full-banner.jpg`, `too-cool-for-school.jpg`
- `public/images/hero/` (2): `hero-mobile-poster.jpg`, `hero-poster.jpg`
- `public/images/logo/` (1): `README.md`
- `public/videos/hero/` (1): `hero.mp4`
- `scripts/` (7): `assets.manifest.json`, `build-manifest.mjs`, `crop.py`, `fetch-assets.mjs`, `gen-images-md.mjs`, `make-placeholders.mjs`, `reference-products.json`
- `src/app/` (2): `App.jsx`, `main.jsx`
- `src/app/layout/` (1): `SiteLayout.jsx`
- `src/app/pages/` (2): `ComingSoon.jsx`, `Home.jsx`
- `src/components/layout/` (10): `AnnouncementBar.jsx`, `AnnouncementBar.module.css`, `Footer.jsx`, `Footer.module.css`, `Header.jsx`, `Header.module.css`, `MobileDrawer.jsx`, `MobileDrawer.module.css`, `SearchOverlay.jsx`, `SearchOverlay.module.css`
- `src/components/media/` (1): `Img.jsx`
- `src/components/sections/` (18): `CollectionTiles.jsx`, `CollectionTiles.module.css`, `Community.jsx`, `Community.module.css`, `FullBanner.jsx`, `FullBanner.module.css`, `Hero.jsx`, `Hero.module.css`, `ImagePanel.jsx`, `ImagePanel.module.css`, `ProductCarousel.jsx`, `ProductCarousel.module.css`, `Reviews.jsx`, `Reviews.module.css`, `ScrollingText.jsx`, `ScrollingText.module.css`, `TrustBadges.jsx`, `TrustBadges.module.css`
- `src/components/ui/` (6): `Logo.jsx`, `Logo.module.css`, `ProductCard.jsx`, `ProductCard.module.css`, `SectionHeader.jsx`, `SectionHeader.module.css`
- `src/config/` (1): `brand.js`
- `src/context/` (2): `CartContext.jsx`, `WishlistContext.jsx`
- `src/data/content/` (1): `home.js`
- `src/data/media/` (2): `images.js`, `media.js`
- `src/data/navigation/` (1): `navigation.js`
- `src/data/products/` (2): `catalog-source.json`, `products.js`
- `src/data/testimonials/` (1): `reviews.js`
- `src/hooks/` (1): `useLockBody.js`
- `src/lib/` (1): `persisted.js`
- `src/styles/` (2): `global.css`, `tokens.css`
- `src/utils/` (2): `format.js`, `slug.js`
- `tests/` (3): `home-interactions.mjs`, `home-layout.mjs`, `media-mode.mjs`
- `public/images/products/` (144): the 36 products below, each as `-1.jpg`, `-2.jpg`, `-3.jpg`, `-4.jpg`

Products:
1. `asymmetric-neck-party-crop-top-and-pleated-shorts-set-black`
2. `floral-patch-work-printed-full-sleeves-jacket-with-matching-skirt-and-solid-crop-top-set-black-white`
3. `full-sleeves-bomber-jacket-black-pink`
4. `graffiti-theme-printed-full-sleeves-sweatshirt-multi`
5. `graphic-printed-full-sleeve-sweatshirt-black`
6. `graphics-printed-sleeveless-crop-puffer-jacket-white-multi`
7. `knit-full-sleeves-inner-with-checkered-print-dungaree-dress-multi`
8. `knit-fur-sleeveless-halter-top-with-solid-pants-set-wine-purple`
9. `knit-sleeveless-back-tie-up-detail-singlet-top-and-matching-shorts-set-green-and-white`
10. `knit-sleeveless-bow-detail-peplum-top-purple`
11. `knit-sleeveless-flower-detail-tank-top-and-tape-detail-tiered-skirt-blue-white`
12. `knit-sleeveless-holographic-asymmetric-layered-party-dress-multi`
13. `knit-sleeveless-keyhole-detail-crop-top-and-matching-tulip-shorts-set-purple-white`
14. `knit-sleeveless-shimmer-pattern-off-shoulder-bow-detail-gathered-panels-dress-black-and-silver`
15. `knit-sleeveless-side-cut-out-ruched-dress-pink-and-white`
16. `knit-sleeveless-statement-bow-detail-a-line-dress-red`
17. `knit-sleeveless-statement-organza-bow-detail-a-line-dress-black-and-white`
18. `knit-sleeveless-statement-rose-applique-detail-a-line-party-dress-blue`
19. `knit-sleeveless-statement-rose-applique-detail-a-line-party-dress-pink`
20. `knit-sleeveless-statement-twisted-bow-detail-crop-top-yellow`
21. `knit-textured-sleeveless-bow-detail-top-and-matching-shorts-pink`
22. `knitted-denim-pocket-detail-barrel-leg-full-length-pant-grey`
23. `satin-woven-sleeveless-bow-detailed-singlet-party-crop-top-red`
24. `sequin-embellished-printed-halter-neck-party-dress-red-cream`
25. `shoulder-tie-up-party-crop-top-and-matching-calf-length-skirt-set-silver`
26. `solid-full-sleeves-one-shoulder-crop-top-and-leaf-printed-pant-set-pink-black`
27. `text-printed-sweatshirt-green`
28. `textured-full-sleeves-collared-jacket-with-tie-up-belt-lilac`
29. `velvet-embossed-regnal-sleeves-sweatshirt-blue`
30. `woven-full-sleeves-wrap-around-lace-detail-top-red`
31. `woven-organza-full-sleeves-twist-detail-shirt-with-matching-inner-and-sequin-skirt-set-purple`
32. `woven-organza-sleeveless-rose-detail-party-top-pink`
33. `woven-sleeveless-embroidery-detail-top-white-multi`
34. `woven-sleeveless-solid-bow-detail-crop-top-and-pant-set-yellow`
35. `woven-sleeveless-textured-rose-applique-detail-bubble-dress-purple`
36. `woven-tweed-full-sleeves-frill-at-neck-with-bow-detail-dress-green-and-white`

## 8. Needs your attention

1. **Delete `taffy-react-backup-2026-12-14.zip` from GitHub.**
2. **Decide on the 66 old copies (section 4):** approve their deletion, or skip them when uploading. Do not run `git add .` until they are gone.
3. **Decide on `scripts/crop.py`:** keep it or delete it (unused).
4. **Upload the 241 missing files and replace `README.md` and `.gitignore`.** The GitHub website allows 100 files per upload and keeps folders only when you drag folders. With Git, `git add .` uploads everything correctly once the old copies are deleted.
5. **Optional:** add your real logo at `public/images/logo/` and set `logo.image` in `src/config/brand.js`.
