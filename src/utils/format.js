import brand from '../config/brand.js';

/** Price in the store currency, e.g. "Rs. 1,299.00". */
export function formatPrice(amount) {
  return `${brand.currency.prefix}${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** Date like "17 Dec 2026" (for demo order history). */
export function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
