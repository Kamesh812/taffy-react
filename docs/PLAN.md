# Implementation plan (revision 2)

> Note (Dec 2026): the project folders were later reorganised; see "Folder structure" in README.md. Paths below are as originally planned.

**Rule:** keep thetaffy.in exactly as it is in content, palette, layout, order, navigation, cards, typography, spacing and shopping behaviour. Change only the images and videos, and use your own brand in place of Taffy's.

Location: `ecommerce-website/taffy-react/`. The ShopHub files (`index.html`, `script.js`, `styles.css`) stay untouched.

---

## 1. What stays identical
All of these are taken from DESIGN-SPEC.md:
- **Copy and order:** every section heading, promotional line and shopping message, word for word, in the same 17-block order.
- **Look:** the exact palette tokens, Syne and Poppins at the measured sizes, 50px insets, 30px gutters and 90px/50px section spacing.
- **Header and menus:** the header layout at each breakpoint, and the menu tree (New Arrival, Shop By Offers, Shop By Age, Girls, Boys, Shop by Category, Shop by Occasion, Trends, Login).
- **Cards and carousels:** the product card (2:3 image, heart, vendor line, title, price), and carousels showing 4 cards on desktop and 2 below 1068px.
- **Pages:** the collection and product-page structures.

## 2. What changes

### Images and videos
Every Taffy image and video is replaced, and nothing is downloaded from thetaffy.in or reused from it.

- **Sources:** properly licensed stock from **Pexels** and **Unsplash**. Both licences allow free commercial use without attribution. Credits still go in `IMAGES.md`.
- **Cropping:** each file is cropped to the slot's exact ratio and size (table below). Every image gets `object-fit: cover`, so nothing is stretched.
- **Hero video:** a licensed kids' fashion clip at 1920×1080, compressed MP4 (H.264, under 8 MB), with a poster frame and a 5:6 mobile crop.
- **Baked-in text:** three reference images have their text inside the picture: the hero, the "Teen Tee Vogue" banner and the "Too Cool for School" and Taffyland panels. The replacements will be clean photos. Where the reference shows text in the image, I'll add **the same words as HTML text** in the same position, font and colour, so the content stays the same.
- **Not generated:** AI image generation isn't available in this setup, so everything will be licensed stock rather than generated images.

### Brand
- Your name and logo replace the Taffy wordmark everywhere Taffy's own name appears: the header logo, page titles, the "Taffykids" vendor line on cards, "TAFFYLAND", the copyright line and the footer contact block.
- Everything else keeps the reference's wording.

### Items to change or label
These would be misleading under your brand:
- **Customer reviews.** The reference shows real Taffy customers' names and words. I'll use clearly labelled **sample reviews** with invented first names and neutral text, in the same card layout, and won't copy theirs.
- **Footer contact details.** Hundredclothes Pvt Ltd's address, phone and email will be swapped for yours. If you don't have them yet, they'll be marked placeholders.
- **"Dispatched 3 lakh + orders" and "from 2032 reviews".** These are Taffy's own figures. I'll keep the wording but make the numbers editable, and flag them as needing your real numbers before launch.

## 3. Motion: only what the reference already has
- **Framer Motion is dropped.** It isn't needed and won't be installed.
- **No new animations or effects.** The only motion will be the reference's own, in plain CSS with its timing (0.25s, `cubic-bezier(0.104,0.204,0.492,1)`):
  - The announcement marquee (20s linear)
  - The "Too cool for school" text marquee
  - The dropdown fade
  - The product card's hover image swap and dots
  - Carousel arrows appearing on hover, and the carousel slide
  - The text-button underline
  - The drawer slides (mobile menu, cart, filters)
- **Reduced motion:** with `prefers-reduced-motion`, the marquees stop and the slides become instant.

## 4. Stack
- Vite, React 18 and React Router.
- CSS Modules plus `tokens.css`.
- Lucide React for icons.
- JavaScript, not TypeScript.
- Playwright as a dev dependency for testing.

## 5. Structure
```
taffy-react/
  DESIGN-SPEC.md  PLAN.md  IMAGES.md  README.md
  public/
    images/{brand,hero,products,girls,boys,banners,trends,occasions,panels}/
    videos/hero/
  src/
    config/brand.js        ← your name, logo, contact details, stats (one file to edit)
    data/                  products.js, navigation.js, collections.js, reviews.js, images.js
    context/               CartContext.jsx, WishlistContext.jsx (localStorage)
    components/layout/     AnnouncementBar, Header, Dropdown, MobileDrawer, SearchOverlay, CartDrawer, Footer
    components/home/       Hero, ProductCarousel, CollectionTiles, ScrollingText, FullBanner,
                           ImageWithText, TrustBadges, Reviews
    components/product/    ProductCard, Gallery, SizePicker, QtyInput, Accordion
    pages/                 Home, Collection, Product, Search, Wishlist, Cart, Login, NotFound
    styles/                tokens.css, global.css
  tests/                   layout.spec.js, shopping.spec.js, visual.spec.js
```

## 6. Image slots
These exact paths, sizes and sections go into IMAGES.md.

| Path | Size | Section |
|---|---|---|
| `videos/hero/hero.mp4` + `hero-poster.jpg` | 1920×1080 | 3 Hero (desktop/tablet) |
| `videos/hero/hero-mobile.mp4` + poster | 1080×1296 (5:6) | 3 Hero (mobile, 450px tall) |
| `images/products/<handle>-1.jpg … -4.jpg` | 1530×2295 (2:3) | Product cards (4, 5, 6, collections, related) and PDP gallery |
| `images/categories/girls/{whole-look,dresses,tops,jumpsuits,bottoms,jacket}.jpg` | 600×600 | 7 Too Cute to Play Basic. |
| `images/categories/boys/{shirts,trouser,outer-jacket,cord-sets}.jpg` | 800×800 | 8 For Not Your Average Boy. |
| `images/general/school-banner.jpg` / `-mobile.jpg` | 2400×1095 / 828×1104 | 10 Full-width banner |
| `images/collections/trends/{resort-ready,y2k-retro,floral-fantasy,sparkle-and-shine}.jpg` | 800×1000 | 11 See What's Trending! |
| `images/general/too-cool-for-school.jpg` | 1080×1920 | 12 Image with text |
| `images/collections/occasions/{stand-out,birthday-look,holiday,playdate}.jpg` | 800×1000 | 13 Wardrobe Goal 24/7 |
| `images/general/community.jpg` | 1080×1920 | 16 Community section (Taffyland block) |
| `images/logo/logo.svg` | 180×60 | Header, footer |

- **Catalogue size:** about 36 demo products (the three homepage carousels at 12 each, with the same names and prices), each with 4 photos. That's about 144 product photos. Where stock is thin, a product reuses a shot from the same outfit or set, so cards stay consistent.

## 7. Phases (each is tested before the next starts)
1. ~~Reference measurement~~ ✔ (DESIGN-SPEC.md)
2. **Assets:**
   - Source and crop all images and videos.
   - Write IMAGES.md with each path, size, section, source URL and licence.
   - Set up the brand config.
   - *Test:* no missing files, every ratio correct.
3. **Homepage:** all 17 blocks, header, dropdowns, drawer, search overlay, cart drawer and footer.
   - *Test:* Playwright at 1440, 1024, 768 and 375, side by side with the reference, plus overflow and console checks.
4. **Inner pages and shopping:**
   - Collection pages with filters (stock, gender, age, price) and the 8 sort options
   - The product page (gallery, sizes, quantity, Add to cart, Buy now, accordions, related products)
   - Cart drawer and page
   - Wishlist page
   - Search
   - The Buy 2 Get 40% Off rule
   - localStorage persistence
   - *Test:* scripted shopping flows.
5. **Responsive pass and fixes.**
6. **Final checks:** full screenshot comparison, production build, broken-image and console sweep, then the delivery report (folder tree, pages, features, what needs a backend, run instructions).

## 8. Demo only (needs a backend)
- Login and accounts
- Checkout and payment (Buy now and Checkout go to a page labelled as a demo; no fake "payment successful")
- Orders and tracking
- Returns and exchange portal
- Submitting reviews
- Live stock levels
- The community WhatsApp link (points to your own link)
