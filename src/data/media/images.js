/**
 * IMAGE & VIDEO PATHS: the single source of truth for every media slot on the site.
 *
 * Components never hard-code a path; they read from here. To change a picture, save a new file
 * over the path below (same name, same size; see docs/IMAGES.md). No component code needs to change.
 * Paths mirror scripts/assets.manifest.json, which docs/IMAGES.md is generated from.
 */

// On mobile the same video is centre-cropped (object-fit: cover) to the 450px hero; only the poster differs.
export const hero = {
  video: '/videos/hero/hero.mp4',
  poster: '/images/hero/hero-poster.jpg',
  mobilePoster: '/images/hero/hero-mobile-poster.jpg',
};

/** Four 2:3 images per product: 1 = card + PDP, 2 = card hover + PDP, 3–4 = PDP detail crops */
export const productImages = (handle) => [1, 2, 3, 4].map((n) => `/images/products/${handle}-${n}.jpg`);

export const girlsTiles = {
  'whole-look': '/images/categories/girls/whole-look.jpg',
  dresses: '/images/categories/girls/dresses.jpg',
  tops: '/images/categories/girls/tops.jpg',
  jumpsuits: '/images/categories/girls/jumpsuits.jpg',
  bottoms: '/images/categories/girls/bottoms.jpg',
  jacket: '/images/categories/girls/jacket.jpg',
};

export const boysTiles = {
  shirts: '/images/categories/boys/shirts.jpg',
  trouser: '/images/categories/boys/trouser.jpg',
  'outer-jacket': '/images/categories/boys/outer-jacket.jpg',
  'cord-sets': '/images/categories/boys/cord-sets.jpg',
};

export const fullBanner = {
  desktop: '/images/general/full-banner.jpg',
  mobile: '/images/general/full-banner-mobile.jpg',
};

export const trendTiles = {
  'resort-ready': '/images/collections/trends/resort-ready.jpg',
  'y2k-retro': '/images/collections/trends/y2k-retro.jpg',
  'floral-fantasy': '/images/collections/trends/floral-fantasy.jpg',
  'sparkle-and-shine': '/images/collections/trends/sparkle-and-shine.jpg',
};

export const occasionTiles = {
  'stand-out': '/images/collections/occasions/stand-out.jpg',
  'birthday-look': '/images/collections/occasions/birthday-look.jpg',
  holiday: '/images/collections/occasions/holiday.jpg',
  playdate: '/images/collections/occasions/playdate.jpg',
};

export const panels = {
  tooCoolForSchool: '/images/general/too-cool-for-school.jpg',
  community: '/images/general/community.jpg',
};
