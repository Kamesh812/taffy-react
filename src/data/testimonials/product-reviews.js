/**
 * SAMPLE product-page reviews for demonstration only. Names and text are invented, not real customers
 * and not copied from the reference. Replace with a real reviews source before launch.
 */
const NAMES = ['Ananya S.', 'Riya M.', 'Kavya', 'Meera P.', 'Divya R.', 'Neha K.', 'Tara', 'Ishita', 'Sneha V.', 'Pooja'];
const TITLES = ['Soft and comfy', 'Looks just like the photo', 'Great for special days', 'Lovely fabric', 'Good quality for the price', 'My daughter loves it'];
const BODIES = [
  'Soft material and neat stitching. The size chart was accurate and it fit perfectly.',
  'Colour is lovely and true to the pictures. It washed well too.',
  'Bought it for a birthday party and got so many compliments. Comfortable all day.',
  'The fabric feels gentle and my little one did not want to take it off.',
  'Good quality for the price and quick delivery. Would order again.',
  'True to size and easy to style. Very happy with this purchase.',
];
const DATES = ['12/04/2026', '11/26/2026', '11/12/2026', '10/30/2026', '10/18/2026', '09/27/2026'];

const hash = (s) => [...s].reduce((h, c) => (h * 33 + c.charCodeAt(0)) >>> 0, 11);

/** Three deterministic sample reviews for a product. */
export function reviewsFor(product) {
  const h = hash(product.handle);
  const ratings = [5, h % 3 === 0 ? 4 : 5, h % 5 === 0 ? 4 : 5];
  return ratings.map((rating, i) => ({
    id: `${product.handle}-r${i}`,
    name: NAMES[(h + i * 3) % NAMES.length],
    date: DATES[(h + i * 2) % DATES.length],
    rating,
    title: TITLES[(h + i * 2) % TITLES.length],
    body: BODIES[(h + i * 3) % BODIES.length],
    verified: i !== 1,
    size: product.sizes[(h + i) % product.sizes.length].label,
  }));
}

/** Star breakdown (5→1) that sums to product.reviewCount. */
export function ratingBreakdown(product) {
  const total = product.reviewCount;
  const weights = product.rating >= 4.7 ? [0.74, 0.19, 0.04, 0.02, 0.01]
    : product.rating >= 4.3 ? [0.58, 0.27, 0.09, 0.04, 0.02]
      : [0.45, 0.3, 0.15, 0.06, 0.04];
  const counts = weights.map((w) => Math.round(total * w));
  counts[0] += total - counts.reduce((a, b) => a + b, 0);
  return counts.map((count, i) => ({ stars: 5 - i, count, percent: total ? Math.round((count / total) * 100) : 0 }));
}
