import brand from '../config/brand.js';

/** Price in the store currency, e.g. "Rs. 1,299.00". */
export function formatPrice(amount) {
  return `${brand.currency.prefix}${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
