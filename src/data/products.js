/**
 * Demo catalogue. Names, handles and prices follow the reference's three homepage carousels
 * (src/data/catalog-source.json). Images come from src/data/images.js. Never from the reference.
 * Attributes used by filters (category, gender, ages, popularity) are derived below.
 */
import source from './catalog-source.json';
import brand from '../config/brand.js';
import { productImages } from './images.js';

export const AGE_GROUPS = ['2-3 Years', '3-4 Years', '4-5 Years', '5-6 Years', '6-7 Years', '7-8 Years', '8-9 Years', '9-10 Years', '10-11 Years', '11-12 Years'];

const CATEGORY_RULES = [
  ['dungaree', 'dresses'], ['dress', 'dresses'], ['jacket', 'winterwear'], ['sweatshirt', 'winterwear'],
  ['set', 'sets-suits'], ['shorts', 'sets-suits'], ['pant', 'bottoms'], ['skirt', 'sets-suits'], ['top', 'tops'],
];
const categoryOf = (title) => {
  const t = title.toLowerCase();
  return (CATEGORY_RULES.find(([k]) => t.includes(k)) || [null, 'tops'])[1];
};
const OCCASION_RULES = [['party', 'birthday'], ['sequin', 'birthday'], ['shimmer', 'birthday'], ['sweatshirt', 'casual-wear'], ['shorts', 'holiday'], ['denim', 'playdate']];
const occasionsOf = (title) => {
  const t = title.toLowerCase();
  const o = OCCASION_RULES.filter(([k]) => t.includes(k)).map(([, v]) => v);
  return o.length ? [...new Set(o)] : ['stand-out'];
};

// Deterministic pseudo-random helpers so demo data is stable between reloads
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

const list = [];
Object.entries(source).forEach(([collection, items]) => {
  if (collection.startsWith('_')) return;
  items.forEach(([title, handle, price, priceFrom], index) => {
    const h = hash(handle);
    list.push({
      id: handle,
      handle,
      title,
      vendor: brand.vendorLabel,
      price,
      priceFrom: Boolean(priceFrom),
      images: productImages(handle),
      collections: [collection, 'new-arrivals', ...(collection === 'too-cool-to-pay-more' ? ['store-exclusives'] : [])],
      category: categoryOf(title),
      gender: 'girls',
      occasions: occasionsOf(title),
      // first size sold out on some products, like the reference's 2-3 Years
      sizes: AGE_GROUPS.map((label, i) => ({ label, available: !(i === 0 && h % 3 === 0) })),
      popularity: 100 - ((h % 60) + index),
      createdAt: 1700000000000 - index * 86400000,
    });
  });
});

export const products = list;
export const productByHandle = Object.fromEntries(list.map((p) => [p.handle, p]));
export const productsInCollection = (key) => list.filter((p) => p.collections.includes(key));

export function formatPrice(amount) {
  return `${brand.currency.prefix}${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
