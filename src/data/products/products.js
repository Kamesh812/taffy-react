/**
 * Demo catalogue. Names, handles and prices for the first 36 products follow the reference's three homepage
 * carousels (src/data/products/catalog-source.json). The extra 16 items (catalog-extra.json) are invented
 * demo products that give the Boys, Jumpsuits, Nightwear, Lounge and Ethnic collections something to show.
 * Images come from src/data/media/images.js and the licensed slots in src/data/media/media.js. Never from the reference.
 *
 * Every product also carries the attributes used by filters and the product page: category, gender, occasions,
 * trends, material, care, pack contents, style ID, rating and per-size stock.
 */
import source from './catalog-source.json';
import extra from './catalog-extra.json';
import brand from '../../config/brand.js';
import { productImages } from '../media/images.js';

export const AGE_GROUPS = ['2-3 Years', '3-4 Years', '4-5 Years', '5-6 Years', '6-7 Years', '7-8 Years', '8-9 Years', '9-10 Years', '10-11 Years', '11-12 Years'];
export const MAX_QTY = 10;

const CATEGORY_RULES = [
  ['dungaree', 'dresses'], ['dress', 'dresses'], ['jacket', 'winterwear'], ['sweatshirt', 'winterwear'],
  ['set', 'sets-suits'], ['shorts', 'sets-suits'], ['pant', 'bottoms'], ['skirt', 'sets-suits'], ['top', 'tops'],
];
const categoryOf = (title) => {
  const t = title.toLowerCase();
  return (CATEGORY_RULES.find(([k]) => t.includes(k)) || [null, 'tops'])[1];
};

const OCCASION_RULES = [
  ['party', 'birthday'], ['sequin', 'birthday'], ['shimmer', 'birthday'], ['organza', 'birthday'],
  ['sweatshirt', 'casual-wear'], ['shirt', 'casual-wear'], ['trouser', 'casual-wear'],
  ['shorts', 'holiday'], ['floral', 'holiday'], ['denim', 'playdate'], ['cord', 'playdate'],
  ['jacket', 'stand-out'], ['bomber', 'stand-out'], ['tweed', 'stand-out'], ['asymmetric', 'stand-out'], ['one-shoulder', 'stand-out'],
];
const occasionsOf = (title) => {
  const t = title.toLowerCase();
  const o = OCCASION_RULES.filter(([k]) => t.includes(k)).map(([, v]) => v);
  return o.length ? [...new Set(o)] : ['stand-out'];
};

// Trends are derived from words in the title. A few are girls-only, like on the reference store.
export const TRENDS = [
  { key: 'floral-fantasy', label: 'Floral Fantasy', girlsOnly: true, re: /floral|flower|rose/ },
  { key: 'sparkle-n-shine', label: 'Sparkle n Shine', girlsOnly: true, re: /sequin|shimmer|holographic|silver/ },
  { key: 'girly-pop', label: 'Girly Pop', girlsOnly: true, re: /bow|pink|peplum|ruched|rose/ },
  { key: 'boss-girl', label: 'Boss Girl', girlsOnly: true, re: /jacket|collared|tweed|one-shoulder|asymmetric|blazer/ },
  { key: 'resort-ready', label: 'Resort Ready', girlsOnly: true, re: /organza|halter|tiered|shorts|yellow|embroidery/ },
  { key: 'y2k-retro', label: 'Y2K Retro', girlsOnly: false, re: /denim|cargo|graphic|graffiti|puffer|bomber|street/ },
  { key: 'elevated-essentials', label: 'Elevated Essentials', girlsOnly: false, re: /solid|pant|trouser|shirt|set|dress|jumpsuit/ },
  { key: 'animal-print', label: 'Animal Print', girlsOnly: true, re: /print|embroidery|graphic/ },
];
const trendsOf = (title, gender) => {
  const t = title.toLowerCase();
  return TRENDS.filter((tr) => (!tr.girlsOnly || gender === 'girls') && tr.re.test(t)).map((tr) => tr.key);
};

// ── Deterministic pseudo-random helpers so demo data is stable between reloads ──
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

// ── Product-page copy helpers ──
const FABRIC_RULES = [
  ['tweed', 'Tweed'], ['organza', 'Organza'], ['satin', 'Satin'], ['denim', 'Denim'], ['velvet', 'Velvet'],
  ['fur', 'Faux Fur'], ['jersey', 'Cotton Jersey'], ['cotton', 'Cotton'], ['cord', 'Corduroy'],
  ['knit', 'Knitted Polyester'], ['woven', 'Woven Polyester'],
];
const materialOf = (title) => (FABRIC_RULES.find(([k]) => title.toLowerCase().includes(k)) || [null, 'Polyester'])[1];

const DETAIL_RULES = [
  ['rose applique', 'a textured rose applique'], ['applique', 'applique detailing'], ['bow', 'a bow detail'],
  ['sequin', 'sequin embellishment'], ['shimmer', 'a subtle shimmer finish'], ['holographic', 'a holographic finish'],
  ['embroider', 'delicate embroidery'], ['checker', 'a checkered print'], ['tiered', 'tiered panels'],
  ['pleated', 'pleated detailing'], ['ruched', 'ruched detailing'], ['halter', 'a halter neckline'],
  ['one-shoulder', 'a one-shoulder neckline'], ['collared', 'a collared neckline'], ['belt', 'a tie-up belt'],
  ['lace', 'lace detailing'], ['frill', 'a frill neckline'], ['cut out', 'a side cut-out'], ['cut-out', 'a side cut-out'],
  ['keyhole', 'a keyhole detail'], ['peplum', 'a peplum hem'], ['cargo', 'cargo pockets'], ['puffer', 'a cosy padded finish'],
  ['patch-work', 'patch-work detailing'], ['graffiti', 'an all-over graffiti print'], ['print', 'a playful print'],
];

const CATEGORY_COPY = {
  dresses: 'A charming dress with a comfortable fit, made for parties, celebrations and every twirl in between.',
  tops: 'A stylish top that pairs effortlessly with pants, skirts and shorts for an easy everyday look.',
  'sets-suits': 'A coordinated set that takes the guesswork out of dressing up — comfy, cute and picture-ready.',
  bottoms: 'Everyday bottoms with a comfortable fit and a durable finish, made for play and everything after.',
  winterwear: 'Cosy layering made fun — warm, lightweight and easy to pair with the rest of their wardrobe.',
  jumpsuits: 'A one-and-done outfit with an easy, comfortable fit for busy days and fun plans.',
  nightwear: 'Soft, breathable nightwear for cosy bedtimes and sweet dreams.',
  'lounge-wear': 'Relaxed, easy-going pieces made for slow weekends, lounging and laid-back days.',
  'ethnic-wear': 'A festive ethnic look with beautiful detailing, made for celebrations and family occasions.',
  shirts: 'A smart-casual shirt with a comfortable fit that is easy to dress up or down.',
  trousers: 'Everyday trousers with a relaxed fit and a durable finish, made for school, play and everything in between.',
  'outer-jackets': 'A warm, layer-ready jacket that keeps little ones cosy without weighing them down.',
  'cord-sets': 'A soft corduroy co-ord set with a comfy fit, made for easy dressing and all-day play.',
};

const descriptionOf = (title, category, material) => {
  const t = title.toLowerCase();
  const base = CATEGORY_COPY[category] || CATEGORY_COPY.tops;
  // Only add a detail line when the title really shows it (skip prints for plain "printed" tees is fine).
  const detail = DETAIL_RULES.find(([k]) => t.includes(k));
  const detailLine = detail && !/print/.test(detail[0]) ? ` Featuring ${detail[1]}.` : detail ? ` With ${detail[1]}.` : '';
  return `${base}${detailLine} Made from ${material.toLowerCase()} with a soft, skin-friendly feel.`;
};

const packOf = (title) => {
  const t = title.toLowerCase();
  if (/lehenga/.test(t)) return '1 Lehenga Choli Set';
  if (/kurta/.test(t)) return '1 Kurta Set';
  if (/night suit/.test(t)) return '1 Night Suit Set';
  if (/jumpsuit/.test(t)) return '1 Jumpsuit';
  if (/dress/.test(t)) return '1 Dress';
  if (/shirt with matching inner/.test(t)) return '1 Shirt, 1 Inner & 1 Skirt';
  if (/jacket with matching skirt/.test(t)) return '1 Jacket, 1 Skirt & 1 Top';
  if (/sweatshirt/.test(t)) return '1 Sweatshirt';
  if (/shirt/.test(t)) return '1 Shirt';
  if (/cord|co-ord/.test(t)) return '1 Top & 1 Bottom';
  if (/jacket/.test(t)) return '1 Jacket';
  if (/(crop top and|top with solid).*pant/.test(t)) return '1 Top & 1 Pant';
  if (/shorts/.test(t)) return '1 Top & 1 Shorts';
  if (/skirt/.test(t)) return '1 Top & 1 Skirt';
  if (/trousers/.test(t)) return '1 Pair of Trousers';
  if (/pant/.test(t)) return '1 Pair of Pants';
  if (/top/.test(t)) return '1 Top';
  if (/set/.test(t)) return '1 Top & 1 Bottom';
  return '1 Outfit';
};

const CARE = ['Gentle Wash', 'Wash dark colours separately'];

const makeSizes = (h) => AGE_GROUPS.map((label, i) => ({ label, available: !(i === 0 && h % 3 === 0) }));

const baseProduct = ({ title, handle, price, priceFrom, images, collections, category, gender, occasions }) => {
  const h = hash(handle);
  const material = materialOf(title);
  return {
    id: handle,
    handle,
    title,
    vendor: brand.vendorLabel,
    price,
    priceFrom: Boolean(priceFrom),
    images,
    collections,
    category,
    gender,
    occasions,
    trends: trendsOf(title, gender),
    // first size sold out on some products, like the reference's 2-3 Years
    sizes: makeSizes(h),
    popularity: 100 - ((h % 60) + (h % 7)),
    createdAt: 1700000000000 - (h % 400) * 86400000,
    material,
    description: descriptionOf(title, category, material),
    care: CARE,
    packContains: packOf(title),
    styleId: String(1000 + (h % 9000)),
    rating: Number((4 + ((h >> 3) % 10) / 10).toFixed(1)),
    reviewCount: 4 + (h % 37),
  };
};

// ── The 36 reference-derived products, in their original order (homepage depends on this order) ──
const list = [];
Object.entries(source).forEach(([collection, items]) => {
  if (collection.startsWith('_')) return;
  items.forEach(([title, handle, price, priceFrom], index) => {
    const h = hash(handle);
    const gender = 'girls';
    const category = categoryOf(title);
    const p = baseProduct({
      title, handle, price, priceFrom,
      images: productImages(handle),
      collections: [collection, 'new-arrivals', ...(collection === 'too-cool-to-pay-more' ? ['store-exclusives'] : [])],
      category, gender, occasions: occasionsOf(title),
    });
    // Keep the original popularity/createdAt formulas for these 36 so homepage ordering never changes.
    p.popularity = 100 - ((h % 60) + index);
    p.createdAt = 1700000000000 - index * 86400000 - list.length * 0;
    list.push(p);
  });
});

// ── Extra demo products (invented names; licensed slots reused for photos) ──
// The 3 extra gallery photos for each item come from other licensed slots for the same gender,
// so a 2×2 gallery never repeats the same picture.
const EXTRA_GALLERY = {
  girls: [
    '/images/categories/girls/whole-look.jpg', '/images/categories/girls/dresses.jpg', '/images/categories/girls/tops.jpg',
    '/images/categories/girls/jumpsuits.jpg', '/images/categories/girls/bottoms.jpg', '/images/categories/girls/jacket.jpg',
    '/images/collections/trends/floral-fantasy.jpg', '/images/collections/trends/sparkle-and-shine.jpg', '/images/collections/occasions/playdate.jpg',
  ],
  boys: [
    '/images/categories/boys/shirts.jpg', '/images/categories/boys/trouser.jpg', '/images/categories/boys/outer-jacket.jpg',
    '/images/categories/boys/cord-sets.jpg', '/images/collections/trends/y2k-retro.jpg', '/images/collections/occasions/stand-out.jpg',
    '/images/general/too-cool-for-school.jpg',
  ],
};
extra.items.forEach((item) => {
  const h = hash(item.handle);
  const pool = EXTRA_GALLERY[item.gender] || EXTRA_GALLERY.girls;
  const start = Math.max(0, pool.indexOf(item.image));
  const others = [];
  for (let n = 0; n < pool.length && others.length < 3; n += 1) {
    const candidate = pool[(start + 1 + n) % pool.length];
    if (candidate !== item.image && !others.includes(candidate)) others.push(candidate);
  }
  const images = [item.image, ...others];
  const p = baseProduct({
    title: item.title,
    handle: item.handle,
    price: item.price,
    images,
    collections: [...item.collections, 'new-arrivals'],
    category: item.category,
    gender: item.gender,
    occasions: item.occasions,
  });
  p.popularity = 60 - (h % 50);
  p.createdAt = 1690000000000 - (h % 200) * 86400000;
  list.push(p);
});

export const products = list;
export const productByHandle = Object.fromEntries(list.map((p) => [p.handle, p]));
export const productsInCollection = (key) => list.filter((p) => p.collections.includes(key));

/** Products that have at least one size available. */
export const inStock = (p) => p.sizes.some((s) => s.available);

/** Free-text search across title, category, gender, occasions and collection names. */
export function searchProducts(query) {
  const terms = String(query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return list.filter((p) => {
    const hay = `${p.title} ${p.category.replace(/-/g, ' ')} ${p.gender} ${p.occasions.join(' ')} ${p.collections.join(' ').replace(/-/g, ' ')}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
}

/** Related products for the "You may also like" carousel: same category, then same collection, then same gender. */
export function relatedProducts(product, limit = 8) {
  const scored = list
    .filter((p) => p.handle !== product.handle)
    .map((p) => {
      let score = 0;
      if (p.category === product.category) score += 4;
      if (p.gender === product.gender) score += 2;
      score += p.collections.filter((c) => product.collections.includes(c)).length;
      score += p.occasions.filter((o) => product.occasions.includes(o)).length;
      score += p.trends.filter((t) => product.trends.includes(t)).length;
      return [score, p];
    })
    .sort((a, b) => b[0] - a[0] || b[1].popularity - a[1].popularity);
  return scored.slice(0, limit).map(([, p]) => p);
}
