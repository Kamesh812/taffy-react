/**
 * IMAGE & VIDEO PATHS: the single source of truth for every media slot on the site.
 *
 * Components never hard-code a path; they read from here. To change a picture, save a new file
 * over the path below (same name, same size; see IMAGES.md). No component code needs to change.
 * Paths mirror scripts/assets.manifest.json, which IMAGES.md is generated from.
 */

// On mobile the same video is centre-cropped (object-fit: cover) to the 450px hero; only the poster differs.
export const hero = {
  video: '/videos/hero/hero.mp4',
  poster: '/videos/hero/hero-poster.jpg',
  mobilePoster: '/videos/hero/hero-mobile-poster.jpg',
};

/** Four 2:3 images per product: 1 = card + PDP, 2 = card hover + PDP, 3–4 = PDP detail crops */
export const productImages = (handle) => [1, 2, 3, 4].map((n) => `/images/products/${handle}-${n}.jpg`);

export const girlsTiles = {
  'whole-look': '/images/girls/whole-look.jpg',
  dresses: '/images/girls/dresses.jpg',
  tops: '/images/girls/tops.jpg',
  jumpsuits: '/images/girls/jumpsuits.jpg',
  bottoms: '/images/girls/bottoms.jpg',
  jacket: '/images/girls/jacket.jpg',
};

export const boysTiles = {
  shirts: '/images/boys/shirts.jpg',
  trouser: '/images/boys/trouser.jpg',
  'outer-jacket': '/images/boys/outer-jacket.jpg',
  'cord-sets': '/images/boys/cord-sets.jpg',
};

export const fullBanner = {
  desktop: '/images/banners/full-banner.jpg',
  mobile: '/images/banners/full-banner-mobile.jpg',
};

export const trendTiles = {
  'resort-ready': '/images/trends/resort-ready.jpg',
  'y2k-retro': '/images/trends/y2k-retro.jpg',
  'floral-fantasy': '/images/trends/floral-fantasy.jpg',
  'sparkle-and-shine': '/images/trends/sparkle-and-shine.jpg',
};

export const occasionTiles = {
  'stand-out': '/images/occasions/stand-out.jpg',
  'birthday-look': '/images/occasions/birthday-look.jpg',
  holiday: '/images/occasions/holiday.jpg',
  playdate: '/images/occasions/playdate.jpg',
};

export const panels = {
  tooCoolForSchool: '/images/panels/too-cool-for-school.jpg',
  community: '/images/panels/community.jpg',
};
