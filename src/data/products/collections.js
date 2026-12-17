/**
 * Collections: every /collections/<handle> referenced by the header, footer, homepage tiles and the
 * collections index resolves here. Rules are derived from product attributes (products.js), so the
 * counts always match the demo catalogue. Banner photos reuse the licensed slots in src/data/media/media.js.
 */
import { products, AGE_GROUPS } from './products.js';

// Local slot paths — every one has a licensed live photo + local fallback via src/components/media/Img.jsx
const IMG = {
  dresses: '/images/categories/girls/dresses.jpg',
  tops: '/images/categories/girls/tops.jpg',
  wholeLook: '/images/categories/girls/whole-look.jpg',
  jumpsuits: '/images/categories/girls/jumpsuits.jpg',
  bottoms: '/images/categories/girls/bottoms.jpg',
  jacket: '/images/categories/girls/jacket.jpg',
  boysShirts: '/images/categories/boys/shirts.jpg',
  boysTrouser: '/images/categories/boys/trouser.jpg',
  boysJacket: '/images/categories/boys/outer-jacket.jpg',
  boysCord: '/images/categories/boys/cord-sets.jpg',
  resort: '/images/collections/trends/resort-ready.jpg',
  y2k: '/images/collections/trends/y2k-retro.jpg',
  floral: '/images/collections/trends/floral-fantasy.jpg',
  sparkle: '/images/collections/trends/sparkle-and-shine.jpg',
  standOut: '/images/collections/occasions/stand-out.jpg',
  birthday: '/images/collections/occasions/birthday-look.jpg',
  holiday: '/images/collections/occasions/holiday.jpg',
  playdate: '/images/collections/occasions/playdate.jpg',
};

const SQUARE = [1, 1];
const PORTRAIT = [4, 5];
const banner = (src, ratio = SQUARE, pos = 'center 25%') => ({ src, ratio, pos });

// Shorthand: name, banner, product predicate
const C = (title, ban, filter) => ({ title, banner: ban, filter });
const has = (p, key) => p.collections.includes(key) || p.category === key;
const titleHas = (p, re) => re.test(p.title.toLowerCase());

export const COLLECTIONS = {
  // ── Featured ──
  all: C('All', banner(IMG.dresses), () => true),
  latest: C('Latest', banner(IMG.sparkle, PORTRAIT), () => true),
  'new-arrivals': C('New Arrivals', banner(IMG.resort, PORTRAIT), () => true),
  offers: C('Offers', banner(IMG.sparkle, PORTRAIT), (p) => has(p, 'big-style-bigger-discounts') || has(p, 'store-exclusives')),
  eoss: C('EOSS', banner(IMG.sparkle, PORTRAIT), (p) => has(p, 'big-style-bigger-discounts')),
  'store-exclusives': C('40% Off', banner(IMG.sparkle, PORTRAIT), (p) => has(p, 'store-exclusives')),
  '40-off': C('40% Off', banner(IMG.sparkle, PORTRAIT), (p) => has(p, 'store-exclusives')),

  // ── Gender ──
  girls: C('Girls', banner(IMG.dresses), (p) => p.gender === 'girls'),
  boys: C('Boys', banner(IMG.boysCord), (p) => p.gender === 'boys'),

  // ── Shop by Category ──
  'sets-suits': C('Sets & Suits', banner(IMG.wholeLook), (p) => has(p, 'sets-suits')),
  dresses: C('Dresses', banner(IMG.dresses), (p) => has(p, 'dresses')),
  tops: C('Tops', banner(IMG.tops), (p) => has(p, 'tops')),
  winterwear: C('Winterwear', banner(IMG.jacket), (p) => has(p, 'winterwear')),
  jumpsuits: C('Jumpsuits', banner(IMG.jumpsuits), (p) => has(p, 'jumpsuits')),
  bottoms: C('Bottoms', banner(IMG.bottoms), (p) => has(p, 'bottoms')),
  nightwear: C('Nightwear', banner(IMG.playdate, PORTRAIT), (p) => has(p, 'nightwear')),
  'ethnic-wear': C('Ethnic Wear', banner(IMG.floral, PORTRAIT), (p) => has(p, 'ethnic-wear')),
  'lounge-wear': C('Lounge Wear', banner(IMG.tops), (p) => has(p, 'lounge-wear')),
  shirts: C('Shirts', banner(IMG.boysShirts), (p) => has(p, 'shirts')),
  trousers: C('Trousers', banner(IMG.boysTrouser), (p) => has(p, 'trousers')),
  'outer-jackets': C('Outer Jackets', banner(IMG.boysJacket), (p) => has(p, 'outer-jackets')),

  // ── Boys' tiles on the homepage ──
  'boys-shirts': C('Boys Shirts', banner(IMG.boysShirts), (p) => p.collections.includes('boys-shirts')),
  'boys-trousers': C('Boys Trousers', banner(IMG.boysTrouser), (p) => p.collections.includes('boys-trousers')),
  'boys-outer-jackets': C('Boys Outer Jackets', banner(IMG.boysJacket), (p) => p.collections.includes('boys-outer-jackets')),
  'boys-cord-sets': C('Boys Cord Sets', banner(IMG.boysCord), (p) => p.collections.includes('boys-cord-sets')),

  // ── Shop by Occasion ──
  occasions: C('Shop by Occasion', banner(IMG.birthday, PORTRAIT), () => true),
  birthday: C('Birthday', banner(IMG.birthday, PORTRAIT), (p) => p.occasions.includes('birthday')),
  holiday: C('Holiday', banner(IMG.holiday, PORTRAIT), (p) => p.occasions.includes('holiday')),
  playdate: C('Playdate', banner(IMG.playdate, PORTRAIT), (p) => p.occasions.includes('playdate')),
  'stand-out': C('Stand Out', banner(IMG.standOut, PORTRAIT), (p) => p.occasions.includes('stand-out')),
  'casual-wear': C('Casual Wear', banner(IMG.wholeLook), (p) => p.occasions.includes('casual-wear')),
  'party-wear': C('Party Wear', banner(IMG.birthday, PORTRAIT), (p) => p.occasions.includes('birthday') || titleHas(p, /party/)),

  // ── Trends ──
  trends: C('Shop by Trends', banner(IMG.resort, PORTRAIT), () => true),
  'floral-fantasy': C('Floral Fantasy', banner(IMG.floral, PORTRAIT), (p) => p.trends.includes('floral-fantasy')),
  'resort-ready': C('Resort Ready', banner(IMG.resort, PORTRAIT), (p) => p.trends.includes('resort-ready')),
  'boss-girl': C('Boss Girl', banner(IMG.standOut, PORTRAIT), (p) => p.trends.includes('boss-girl')),
  'girly-pop': C('Girly Pop', banner(IMG.sparkle, PORTRAIT), (p) => p.trends.includes('girly-pop')),
  'sparkle-n-shine': C('Sparkle n Shine', banner(IMG.sparkle, PORTRAIT), (p) => p.trends.includes('sparkle-n-shine')),
  'sparkle-and-shine': C('Sparkle And Shine', banner(IMG.sparkle, PORTRAIT), (p) => p.trends.includes('sparkle-n-shine')),
  'y2k-retro': C('Y2K Retro', banner(IMG.y2k, PORTRAIT), (p) => p.trends.includes('y2k-retro')),
  'elevated-essentials': C('Elevated Essentials', banner(IMG.wholeLook), (p) => p.trends.includes('elevated-essentials')),
  'animal-print': C('Animal Print', banner(IMG.floral, PORTRAIT), (p) => p.trends.includes('animal-print')),

  // ── Collections-index tiles & aliases ──
  'whole-look': C('Whole Look', banner(IMG.wholeLook), (p) => has(p, 'sets-suits') || has(p, 'jumpsuits') || has(p, 'ethnic-wear')),
  'pocket-friendly-fashion': C('Pocket Friendly Fashion', banner(IMG.tops), (p) => p.price <= 999),
  cargos: C('Cargos', banner(IMG.y2k, PORTRAIT), (p) => p.collections.includes('cargos') || titleHas(p, /cargo/)),
  'cord-sets': C('Cord Sets', banner(IMG.boysCord), (p) => has(p, 'cord-sets') || has(p, 'boys-cord-sets')),
  'oversize-look': C('Oversize Look', banner(IMG.boysJacket), (p) => p.collections.includes('oversize-look') || titleHas(p, /sweatshirt|puffer|bomber/)),
  'street-wear': C('Street Wear', banner(IMG.y2k, PORTRAIT), (p) => p.collections.includes('street-wear') || p.trends.includes('y2k-retro')),
  fusion: C('Fusion', banner(IMG.floral, PORTRAIT), (p) => p.collections.includes('fusion') || has(p, 'ethnic-wear')),
};

// Shop by Age: age-2-3 … age-11-12 (slugs built from the first token of each age group)
AGE_GROUPS.forEach((age) => {
  COLLECTIONS[`age-${age.split(' ')[0]}`] = C(age, banner(IMG.wholeLook), (p) => p.sizes.some((s) => s.label === age && s.available));
});

/** Resolve a collection handle. Returns { handle, title, banner, products } or null when unknown. */
export function resolveCollection(rawHandle) {
  const handle = String(rawHandle || '').toLowerCase();
  const meta = COLLECTIONS[handle];
  if (!meta) return null;
  return { handle, ...meta, products: products.filter(meta.filter) };
}

/** Tiles for the /collections landing page ("Every Moment, Every Style"). */
export const collectionTiles = [
  { label: 'Girls', handle: 'girls' },
  { label: 'Boys', handle: 'boys' },
  { label: 'Dresses', handle: 'dresses' },
  { label: 'Tops', handle: 'tops' },
  { label: 'Sets & Suits', handle: 'sets-suits' },
  { label: 'Bottoms', handle: 'bottoms' },
  { label: 'Jumpsuits', handle: 'jumpsuits' },
  { label: 'Winterwear', handle: 'winterwear' },
  { label: 'Ethnic Wear', handle: 'ethnic-wear' },
  { label: 'Lounge Wear', handle: 'lounge-wear' },
  { label: 'Nightwear', handle: 'nightwear' },
  { label: 'Birthday Look', handle: 'birthday' },
  { label: 'Holiday', handle: 'holiday' },
  { label: 'Playdate', handle: 'playdate' },
  { label: 'Stand Out', handle: 'stand-out' },
  { label: 'Resort Ready', handle: 'resort-ready' },
  { label: 'Y2K Retro', handle: 'y2k-retro' },
  { label: 'Floral Fantasy', handle: 'floral-fantasy' },
  { label: 'Sparkle n Shine', handle: 'sparkle-n-shine' },
  { label: '40% Off', handle: 'store-exclusives' },
  { label: 'Latest', handle: 'latest' },
  { label: 'All', handle: 'all' },
];

/** The small category strip below the product grid on collection pages. */
export const categoryStrip = [
  { label: 'Dresses', handle: 'dresses', image: IMG.dresses },
  { label: 'Tops', handle: 'tops', image: IMG.tops },
  { label: 'Whole Look', handle: 'whole-look', image: IMG.wholeLook },
  { label: 'Jumpsuits', handle: 'jumpsuits', image: IMG.jumpsuits },
  { label: 'Bottoms', handle: 'bottoms', image: IMG.bottoms },
  { label: 'Nightwear', handle: 'nightwear', image: IMG.playdate },
];

/** "Seasons Must Haves" tiles at the bottom of the product page. */
export const seasonsMustHaves = [
  { label: 'Casual wear', handle: 'casual-wear', image: IMG.playdate },
  { label: 'Ethnic wear', handle: 'ethnic-wear', image: IMG.floral },
  { label: 'Nightwear', handle: 'nightwear', image: IMG.resort },
  { label: 'Party wear', handle: 'party-wear', image: IMG.birthday },
  { label: 'Lounge wear', handle: 'lounge-wear', image: IMG.tops },
  { label: 'Winterwear to fall in love!', handle: 'winterwear', image: IMG.jacket },
];

/** Banner image lookup for tiles: the same photo the collection uses for its banner. */
export const tileImage = (handle) => COLLECTIONS[handle]?.banner.src || IMG.dresses;
export { IMG as collectionImages };
