// Builds scripts/assets.manifest.json: one entry per image/video slot in the site.
// Run: node scripts/build-manifest.mjs   (keeps any source/licence info already recorded)
import fs from 'node:fs';

const ref = JSON.parse(fs.readFileSync(new URL('./reference-products.json', import.meta.url)));
const out = new URL('./assets.manifest.json', import.meta.url);
const prev = fs.existsSync(out) ? Object.fromEntries(JSON.parse(fs.readFileSync(out)).map((e) => [e.path, e])) : {};

const slots = [];
// keywords: suggested Pexels/Unsplash search; orientation: portrait | landscape | square
// derivedFrom: slot is a tighter crop of another slot's photo (no separate download)
const add = (path, w, h, section, usage, keywords = '', extra = {}) =>
  slots.push({ path, w, h, section, usage, ratio: ratio(w, h), orientation: w > h ? 'landscape' : w < h ? 'portrait' : 'square', keywords, ...extra });
function ratio(w, h) { const g = (a, b) => (b ? g(b, a % b) : a); const d = g(w, h); return `${w / d}:${h / d}`; }

// Search keywords for a product, built from its name: garment + colour + "kid studio"
const GARMENTS = [
  ['dungaree', 'dungaree dress'], ['jumpsuit', 'jumpsuit'], ['puffer', 'puffer jacket'], ['bomber', 'bomber jacket'],
  ['jacket', 'jacket'], ['sweatshirt', 'sweatshirt'], ['skirt set', 'crop top and skirt'], ['shorts', 'top and shorts'],
  ['pant set', 'crop top and pants'], ['pants set', 'top and pants'], ['pant', 'wide leg pants'], ['dress', 'party dress'],
  ['top', 'top'],
];
function productKeywords(name) {
  const lower = name.toLowerCase();
  const garment = (GARMENTS.find(([k]) => lower.includes(k)) || [, 'outfit'])[1];
  const colour = (name.split(/\s*-\s*/).pop() || '').toLowerCase().replace(/\/|&|and/g, ' ').replace(/\s+/g, ' ').trim();
  return `${colour} ${garment} girl kid studio`.replace(/\s+/g, ' ');
}

// 3 Hero
add('videos/hero/hero.mp4', 1920, 1080, '3 Hero', 'Background video, desktop and tablet (100vh, object-fit: cover). Muted, looping, no baked-in text', 'kids fashion studio posing', { pexelsVideo: 6724073, note: 'Suggested: "Children Posing at the Camera" by cottonbro studio (Pexels video 6724073)' });
add('images/hero/hero-poster.jpg', 1920, 1080, '3 Hero', 'Poster frame, desktop and tablet (first frame of hero.mp4)', '', { derivedFrom: 'videos/hero/hero.mp4' });
add('images/hero/hero-mobile-poster.jpg', 1080, 1296, '3 Hero', 'Poster, mobile (centre crop of hero poster; on mobile hero.mp4 is centre-cropped to 450px tall)', '', { derivedFrom: 'videos/hero/hero.mp4' });

// 4–6 Product carousels (+ collection grids, PDP gallery, related, reviews thumbnails)
const sections = {
  'main-character-fits': '4 Main Character Fits.',
  'too-cool-to-pay-more': '5 Too Cool to Pay More',
  'big-style-bigger-discounts': '6 BIG STYLE. BIGGER DISCOUNTS.',
};
for (const [key, list] of Object.entries(ref)) {
  if (key.startsWith('_')) continue;
  for (const [name, handle] of list) {
    const kw = productKeywords(name);
    add(`images/products/${handle}-1.jpg`, 1530, 2295, sections[key], `Card primary image + PDP image 1 — ${name}`, kw);
    add(`images/products/${handle}-2.jpg`, 1530, 2295, sections[key], `Card hover image + PDP image 2 — ${name}`, kw, { sameShootAs: `images/products/${handle}-1.jpg` });
    add(`images/products/${handle}-3.jpg`, 1530, 2295, sections[key], `PDP image 3 (detail crop of image 1) — ${name}`, '', { derivedFrom: `images/products/${handle}-1.jpg`, zoom: 1.6 });
    add(`images/products/${handle}-4.jpg`, 1530, 2295, sections[key], `PDP image 4 (detail crop of image 2) — ${name}`, '', { derivedFrom: `images/products/${handle}-2.jpg`, zoom: 1.6 });
  }
}

// 7 Girls tiles (square)
const GIRLS = { 'whole-look': 'girl matching outfit set studio', dresses: 'little girl dress portrait', tops: 'girl crop top studio', jumpsuits: 'girl jumpsuit', bottoms: 'girl skirt jeans studio', jacket: 'girl jacket fashion' };
for (const [t, kw] of Object.entries(GIRLS))
  add(`images/categories/girls/${t}.jpg`, 600, 600, '7 Too Cute to Play Basic.', `Category tile: ${t.replace('-', ' ')}`, kw);
// 8 Boys tiles (square)
const BOYS = { shirts: 'boy shirt studio portrait', trouser: 'boy trousers fashion', 'outer-jacket': 'boy jacket fashion', 'cord-sets': 'boy matching outfit set' };
for (const [t, kw] of Object.entries(BOYS))
  add(`images/categories/boys/${t}.jpg`, 800, 800, '8 For Not Your Average Boy.', `Category tile: ${t.replace('-', ' ')}`, kw);
// 10 Full-width banner
add('images/general/full-banner.jpg', 2400, 1095, '10 Full-width banner', 'Desktop/tablet banner (replaces the "Teen Tee Vogue" collage)', 'kids graphic t-shirt street style group');
add('images/general/full-banner-mobile.jpg', 828, 1104, '10 Full-width banner', 'Mobile crop (3:4) of full-banner.jpg', '', { derivedFrom: 'images/general/full-banner.jpg' });
// 11 Trending tiles (4:5)
const TRENDS = { 'resort-ready': 'kids summer beach fashion', 'y2k-retro': 'girl retro sunglasses fashion', 'floral-fantasy': 'girl floral dress', 'sparkle-and-shine': 'girl sequin party dress' };
for (const [t, kw] of Object.entries(TRENDS))
  add(`images/collections/trends/${t}.jpg`, 800, 1000, "11 See What's Trending!", `Trend tile: ${t.replaceAll('-', ' ')}`, kw);
// 12 Image with text
add('images/general/too-cool-for-school.jpg', 1080, 1920, '12 Image with text', 'Tall panel, left column (text overlaid in HTML)', 'kids school uniform fashion');
// 13 Occasion tiles (4:5)
const OCC = { 'stand-out': 'stylish kid fashion portrait', 'birthday-look': 'girl birthday party dress', holiday: 'kids vacation outfit', playdate: 'kids playing casual clothes' };
for (const [t, kw] of Object.entries(OCC))
  add(`images/collections/occasions/${t}.jpg`, 800, 1000, '13 Wardrobe Goal 24/7', `Occasion tile: ${t.replace('-', ' ')}`, kw);
// 16 Community panel
add('images/general/community.jpg', 1080, 1920, '16 Community (TAFFYLAND block)', 'Tall panel, left column (text overlaid in HTML)', 'girl sunglasses summer portrait');
// Brand
add('images/logo/logo.svg', 180, 60, 'Header / footer', 'Optional logo file. Unused while brand.logo.image is null (the text wordmark shows instead)', '', { optional: true, manual: true });

const merged = slots.map((s) => ({ ...s, source: null, sourceUrl: null, creator: null, licence: null, status: 'placeholder', ...(prev[s.path] ? pick(prev[s.path]) : {}) }));
function pick(e) { const { source, sourceUrl, creator, licence, status, note } = e; return { source, sourceUrl, creator, licence, status, note }; }
fs.writeFileSync(out, JSON.stringify(merged, null, 2));
console.log(`${merged.length} slots written`);
