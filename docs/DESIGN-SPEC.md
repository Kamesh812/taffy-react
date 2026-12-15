# Taffy Kids recreation: design specification (Phase 1)

Measured live on https://thetaffy.in on 14 Dec 2026 in the built-in browser at 1440×900, 1024×768, 768×1024 and 375×812, using computed styles and element rectangles.

The reference is Shopify's **Reformation** theme (v1.7.5), customised as "Ononetap X Taffykids". That's why the layout uses a 12-column grid with 15px gutters, Flickity carousels and the theme's own easing curve.

---

## 1. Design tokens

### Colour
| Token | Value | Used for |
|---|---|---|
| `--color-body` | `#151515` | All text, icons, prices, sale badge background |
| `--bg-body` | `#ffffff` | Page, header and footer background |
| `--bg-body-darken` | `#f7f7f7` | Image placeholders, subtle panels |
| `--color-border` | `#e2e2e2` | Dividers, header border, inputs |
| `--color-form-border` | `#dedede` | Form fields |
| `--color-accent-pink` | `#ff8ac9` | Primary buttons (Add to cart), review stars, reviewer names |
| `--color-star` | `#fd52e3` | Low-stock text, theme stars |
| `--color-instock` | `#279a4b` | "In stock" text |
| `--announcement-bg` | `#0a0909` | Announcement bar |
| `--announcement-text` | `#ffffff` | Announcement bar text |
| `--footer-text` | `#0b0b0b` | Footer |
| `--badge-sold-out` | `#939393` | Sold-out badge |
| Logo | Pink wordmark "taffykids" (about `#ff8ac9`) | Header |

The site uses no gradients apart from the PDP's soft pink "Buy 2 Get 40% Off" card.

### Typography
Both fonts are free on Google Fonts.

| Role | Font | Size (desktop / tablet / mobile) | Weight | Other |
|---|---|---|---|---|
| Body | **Syne** | 17px / line-height 27.2px | 400 | |
| Section heading (h2) | **Poppins** | 34px / 30px / 26px, line-height 42px | 600 | Centred; uses the author's capitalisation (e.g. "BIG STYLE. BIGGER DISCOUNTS." is typed in caps) |
| Reviews heading | Poppins | 40px / 36px / 28px | 400 | Centred |
| Nav link (desktop) | Syne | 15px / line-height 24px | 500 | Uppercase |
| Dropdown link | Syne | 15px | 400 | Uppercase, padding 5px 0 |
| Mobile drawer link | Syne | 24px / line-height 38.4px | 400 | Letter-spacing 1.2px |
| Announcement | Syne | 13px | 400 | Letter-spacing 0.39px |
| Text button ("Shop Latest") | Syne | 15px / line-height 17px | 400 | Letter-spacing 0.3px, underlined (see §3) |
| Tile label | Syne | 15px | 400 | Uppercase, letter-spacing 0.3px, text button style |
| Card vendor ("Taffykids") | Syne | 11px | 400 | Letter-spacing 1.1px |
| Card title | Syne | 15px / line-height 22.5px | 500 | Capitalised, 2 lines, margin-bottom 5px |
| Card price | Syne | 15px | 400 | Letter-spacing 0.3px, format `Rs. 1,699.00` |
| "From" prefix | Syne | 11px | 400 | Uppercase |
| Scrolling text | Syne | 28px / line-height 44.8px | 600 | |
| Trust badges | Syne | 15px / line-height 24px | Title 600, line 400 | |
| Footer | Syne | 15px / line-height 24px | 400 | |
| PDP title | Syne | 28px | 500 | Capitalised |
| PDP price | Syne | 20px | 400 | |
| PDP option label | Syne | 13px | 600 | Uppercase: "SIZE (AGE GROUP): 3-4 YEARS" |
| Primary button | Syne | 14px | 600 | Uppercase, letter-spacing 0.02em |

### Shape and motion
- Button radius: **10px**. Badge radius: **13px**. Images and tiles: **0px** (square corners).
- Circular controls (wishlist heart, carousel arrows) use `border-radius: 50%` on a white background.
- Shadows:
  - Card heart: `0 1px 5px rgba(0,0,0,.086)`
  - Arrows and dropdowns: `0 2px 10px rgba(0,0,0,.15)`
  - Sticky header: small bottom shadow
- Easing everywhere: **`0.25s cubic-bezier(0.104, 0.204, 0.492, 1)`**
- Announcement marquee: `20s linear infinite`, moving left.
- The site has no scroll-reveal animations. The body class is `animations-false`, so Framer Motion will be used only for drawer, overlay and dropdown transitions.

### Layout grid
| Breakpoint | Range | Page inset | Gutter |
|---|---|---|---|
| Mobile | ≤ 767px | 15px | about 8–15px |
| Tablet | 768–1067px | 50px | 30px |
| Desktop | ≥ 1068px (wider type steps at 1200px) | 50px (row padding 35px + column padding 15px) | 30px |

Section spacing is **90px desktop and 50px mobile**, applied as top margin, with the bottom margin turned off on carousel sections.

---

## 2. Global chrome

### Announcement bar
- Height **45px**, background `#0a0909`, white text.
- An infinite marquee repeats "Buy 2 Get 40% Off" with a small ☆/❄ glyph between repeats.
- Each item links to the store-exclusives collection.
- It scrolls away with the page and is not sticky.

### Header
**Desktop (≥ 1068px):**
- Height **89px**, white, sticky with a small shadow.
- Logo at left: **138×46** at x = 50.
- Navigation is centred and wraps to **two rows**:
  - Row 1: NEW ARRIVAL · SHOP BY OFFERS ▾ · SHOP BY AGE ▾ · GIRLS · BOYS · SHOP BY CATEGORY ▾
  - Row 2: SHOP BY OCCASION ▾ · TRENDS ▾ · LOGIN
- Icons at right: search, wishlist with a count bubble, cart with a count bubble. Bubbles are small black circles with white numbers.
- The active or hovered link gets an underline.

**Dropdowns.** These are simple dropdowns, not full-width mega menus.
- Absolutely positioned, white, **padding 22px 30px**, shadow `0 2px 10px rgba(0,0,0,.15)`, about 190px wide.
- They open on hover with a 0.25s fade.
- Contents:
  - Shop By Offers: EOSS, 40% OFF
  - Shop By Age: 2-3 through 11-12 Years (10 links)
  - Shop by Category: Sets & Suits, Dresses, Tops, Winterwear, Jumpsuits, Bottoms, Nightwear
  - Shop by Occasion: Birthday, Holiday, Playdate, Stand Out, Casual Wear
  - Trends: Floral Fantasy, Resort Ready, Boss Girl, Girly Pop, Sparkle n Shine, Y2K Retro, Elevated Essentials, Animal Print

**Tablet and laptop (768–1067px, including 1024):**
- Height **87px**.
- Hamburger at left, logo **centred** (138×46), icons at right.
- No inline navigation.

**Mobile (≤ 767px):**
- Height **82px**.
- Hamburger at left, logo centred (**123×41**), search, wishlist and cart at right.

**Mobile drawer:**
- Slides in from the left over a dark overlay. White, padding 0 50px.
- Top-level links are 24px Syne. Items with children expand into sub-lists.
- A footer area holds Login.

### Footer
- White background, padding **65px 0**, text `#0b0b0b`, 15px/24px.
- Three columns at desktop:
  - **Contact Us** (about 450px wide, at x = 50):
    - Company name: Hundredclothes Private Limited
    - Address: K-6, Ansa Industry, Saki Vihar Road, Saki Naka, Andheri, Mumbai – 400072
    - Office Time: 10AM – 7PM
    - Customer care: +91 9324153848 (10AM – 7PM)
    - Return Or Exchange (link)
    - Email: support@thetaffy.in
  - **About Us** (at x = 727): About Us, Sitemap, Blogs, Contact Us
  - **Help** (at x = 953): Terms And Conditions, Return And Exchange Policy, Shipping Policy, Privacy Policy, FAQ, Return
- Bottom line: "© 2026 taffykids. All rights reserved." in small text.
- The columns stack on mobile.
- The page has no social icons.
- A pink floating chat bubble at bottom right comes from a third-party widget and is **not** part of the theme.

---

## 3. Shared components

### Product card
Measured at 1440: **309px wide**, total height about 567px.
- **Image area:** 2:3 (309×463), `object-fit: cover`, no radius.
  - On hover the secondary image cross-fades in. A row of image dots appears near the bottom of the image (opacity 0→1, 0.25s).
- **Wishlist heart:** 40×40 white circle, top-right inset 10px, heart icon.
- **Below the image:**
  - Vendor line "Taffykids" (11px)
  - Title (15/22.5, weight 500, 2 lines)
  - Price, with an optional "FROM" prefix
- **Sale badge** (when shown): black pill, white 10px uppercase text, weight 600, radius 13px, at the image's top-left.

### Product carousel
- Shows **4 cards** at ≥ 1068px, **2** at 768–1067px and **2** (169px each) at mobile.
- The next card peeks in at the right edge.
- Arrows are **48×48 white circles** with the shadow above, vertically centred on the images, at the left and right edges (x = 26 and right-26).
- The arrows are **hidden (opacity 0) until the section is hovered**. On mobile there are no arrows; you swipe.
- The carousel doesn't wrap around or autoplay.

### Section header
- Centred h2 (Poppins 600).
- Optional single-line subheading in body text.
- Optional **text button**: 15px label with a 1px underline at 40% opacity. On hover a solid underline grows from left to right (`scaleX(0→1)`).

### Collection tile
- Square or portrait image, no radius.
- Label underneath in the text button style (uppercase, centred).

---

## 4. Homepage sections, in order (desktop 1440 measurements)

| # | Section | Desktop | Tablet (768) | Mobile (375) |
|---|---|---|---|---|
| 1 | Announcement marquee | 45px | 45px | 45px |
| 2 | Header | 89px, 2-row nav | 87px, hamburger | 82px, hamburger |
| 3 | **Hero**: full-bleed autoplaying, muted, looping video. Its slogan "Young. Wild. Well Dressed." is **part of the video**; no HTML text or button sits on top. | 100vh (900px), `object-fit: cover` | 100vh (1024px) | **450px** fixed |
| 4 | **"Main Character Fits."** with text button **Shop Latest**, then a product carousel (12 products) | 4 cards × 309px | 2 × 311px | 2 × 169px, swipe |
| 5 | **"Too Cool to Pay More"** with subheading "Flat 40% Off — No Minimum Purchase!", text button **Shop Store Exclusives**, then a product carousel | Same as #4 | Same | Same |
| 6 | **"BIG STYLE. BIGGER DISCOUNTS."**: product carousel, some cards priced "FROM" | Same | Same | Same |
| 7 | **"Too Cute to Play Basic."**: 6 square tiles (Whole Look, Dresses, Tops, Jumpsuits, Bottoms, Jacket) | 6 col × **196px** | 6 col × 84px | 2 col × 168px (3 rows) |
| 8 | **"For Not Your Average Boy."**: 4 square tiles (Shirts, Trouser, Outer Jacket, Cord Sets) | 4 col × **309px** | 4 col × 141px | 2 col × 168px |
| 9 | **Scrolling text**: "Too cool for school" repeated, 28px/600, infinite marquee | 105px tall | 105px | 105px |
| 10 | **Full-width banner** ("Teen Tee Vogue" collage); its text is part of the image | 830px section, image about 1567×715, slightly over-scaled (cover) | 830px | 600px (image 413×550) |
| 11 | **"See What's Trending!"**: 4 portrait tiles (Resort Ready, Y2K Retro, Floral Fantasy, Sparkle And Shine) | 4 col × **309×386** (4:5) | 4 col × 141×176 | 2 col × 168×210 |
| 12 | **Image with text**: the "Too Cool for School / For kids who make the rules" image (text is part of the image) | Image **570×1013** in the left column; the right column is **empty** on the reference | Image 301×535 | Full width 375×667 |
| 13 | **"Wardrobe Goal 24/7"** with subheading "For all occasions of your little ones", then 4 portrait tiles (Stand Out, Birthday Look, Holiday, Playdate) | 4 col × 309×386 | 4 col × 141×176 | Horizontal swipe, 158×197 |
| 14 | **Trust badges**: 4 columns, each with a line icon, bold title and line. Text: Happy customer / Dispatched 3 lakh + orders; Express Delivery / Across India in 48 hours; Easy Refund / No questions asked; Easy Returns / Free pick up | 105px, padding 30px 0 | 190px (2×2) | Swipe row |
| 15 | **"Let customers speak for us"**: 5 pink stars with "from 2032 reviews ✓", then review cards, each centred: stars, **bold title**, body, reviewer name, product thumbnail (218×56 strip). Arrows sit below. | about 487px, cards 218px wide | Cards 291px | Cards 327px |
| 16 | **TAFFYLAND 🍭**: image with text. Left is a tall photo whose WhatsApp/QR artwork is part of the image. Right is centred text: heading "TAFFYLAND 🍭", then "Indulge in a world of latest fashion and vibrant flavours! 🍬 Join us in the Taffyland WhatsApp community, where fashion enthusiasts unite to share the joy of all things sweet deals!" | 1521px tall, image about 57% / text 43% | Image 452×803 | Stacked, image 375×667 |
| 17 | **Footer** | 558px | 887px | 693px |

---

## 5. Inner pages (measured for Phase 4)

**Collection page:**
- **350px** banner with the uppercase title (e.g. "NEW ARRIVALS CLUB"), plus a product count ("758 PRODUCTS").
- A **FILTER AND SORT** button opens a side drawer.
- Filter groups: **Stock, Gender, Size (Age Group), Price**.
- Sort options: Featured, Best selling, A–Z, Z–A, Price low–high, Price high–low, Date old–new, Date new–old.
- Grid is **4 × 309px** at desktop with about 30px gaps, using the same card as the homepage.

**Product page (desktop):**
- **Left:** 2×2 image grid, each image **391×586** (2:3), about 3px gaps, starting at x = 50.
- **Right:** sticky column about 480px wide at x = 895, containing in order:
  1. Breadcrumb (Home / Product)
  2. Vendor
  3. Title (28px/500)
  4. Price (20px)
  5. Pink **"Better together: BUY 2 GET 40% OFF"** promo card, which shows the discounted price
  6. "SIZE (AGE GROUP): …" label, then a row of size boxes (2-3 … 11-12 Years, sold-out ones struck through)
  7. Quantity box (87×48, 1px border, radius 10) next to an **ADD TO CART** button (383×48, `#ff8ac9`, radius 10, 14px/600 uppercase)
  8. Accordions: **Product Details, Material, Care Instruction, Pack Contains, Style ID**
- Below: **Customer Reviews**, then a **"YOU MAY ALSO LIKE"** carousel.

**Catalogue data shape** (from the store's public product JSON):
- Each product has a title, handle, tags (`girls`, `dress`, `partywear`, `latest`, colour, …) and the vendor "taffykids".
- Options are **Size (Age Group)**: 2-3, 3-4, 4-5, 5-6, 6-7, 7-8, 8-9, 9-10, 10-11, 11-12 Years, and **Gender**.
- Each size has its own price and stock status. No compare-at prices are used.
- Each product has 4 images at about 1530×2295 (2:3).

---

## 6. Image slots (full list goes in IMAGES.md in Phase 3)

| Slot | Ratio / size to supply |
|---|---|
| Hero | Video plus poster, 16:10 desktop crop, 5:6 mobile crop, at least 1920×1200 |
| Product photos | 2:3, 1530×2295, 2 per card (primary and hover) and 4 per PDP |
| Girls' category tiles | 1:1, 600×600, × 6 |
| Boys' category tiles | 1:1, 800×800, × 4 |
| Mid-page banner | About 2.2:1, 2400×1095 desktop; 3:4 mobile crop |
| Trending tiles | 4:5, 800×1000, × 4 |
| Occasion tiles | 4:5, 800×1000, × 4 |
| "Too cool for school" panel | About 9:16, 1080×1920 |
| Taffyland panel | About 9:16, 1080×1920 |
| Review thumbnails | Product photos reused |
| Logo | SVG/PNG, 180×60 |

---

## 7. Decisions needed before Phase 3

1. **Hero text.** On the reference, "Young. Wild. Well Dressed." is part of the video and there's no button. Should the hero be a bare video/image slot (faithful), or should I overlay real HTML text and a **Shop Latest** button (more usable with a placeholder)? *Recommendation: faithful bare slot. "Shop Latest" already sits directly under it in section 4, exactly as on the reference.*
2. **Section 12's empty right column.** Mirror it as it is, or close it up? *Recommendation: mirror it.*
3. **"Buy 2 Get 40% Off".** Apply it as a working cart rule (40% off the cheaper items whenever there are 2 or more), or show it as banner text only? *Recommendation: a working cart rule, clearly labelled as a frontend demo.*
4. **Third-party widgets.** Rebuild the Judge.me reviews carousel natively with sample data, and leave out the WhatsApp chat bubble.
