import { productByHandle } from '../data/products/products.js';

export const OFFER = {
  name: 'Buy 2 Get 40% Off',
  percent: 40,
  rule: '40% off the cheaper item in every pair',
};

const toPaise = (rupees) => Math.round(rupees * 100);
const fromPaise = (paise) => Math.round(paise) / 100;

/**
 * Price the cart (pure function, used by CartContext and the demo checkout).
 *
 * "Buy 2 Get 40% Off" demo rule: every unit in the cart is paired from the most expensive down;
 * in each pair the cheaper unit gets 40% off. An odd unit left over stays at full price until
 * another item is added. Frontend demo only — the final discount is confirmed at checkout.
 */
export function priceCart(lines) {
  const items = [];
  (lines || []).forEach((line) => {
    const product = productByHandle[line.handle];
    if (!product) return;
    const qty = Math.min(10, Math.max(1, Math.round(Number(line.qty) || 1)));
    items.push({ handle: line.handle, size: line.size, qty, product, unitPaise: toPaise(product.price) });
  });

  const units = [];
  items.forEach((item, idx) => {
    for (let n = 0; n < item.qty; n += 1) units.push({ idx, paise: item.unitPaise });
  });
  units.sort((a, b) => b.paise - a.paise);

  let discountPaise = 0;
  let pairs = 0;
  const discountByItem = items.map(() => 0);
  for (let i = 0; i + 1 < units.length; i += 2) {
    const cheaper = units[i + 1];
    const share = Math.round(cheaper.paise * (OFFER.percent / 100));
    discountPaise += share;
    discountByItem[cheaper.idx] += share;
    pairs += 1;
  }

  const subtotalPaise = items.reduce((sum, it) => sum + it.unitPaise * it.qty, 0);
  const priced = items.map((it, idx) => ({
    handle: it.handle,
    size: it.size,
    qty: it.qty,
    product: it.product,
    unitPrice: fromPaise(it.unitPaise),
    lineTotal: fromPaise(it.unitPaise * it.qty),
    discount: fromPaise(discountByItem[idx]),
    payable: fromPaise(it.unitPaise * it.qty - discountByItem[idx]),
  }));

  const count = items.reduce((n, it) => n + it.qty, 0);
  const cheapestPaise = units.length ? units[units.length - 1].paise : 0;
  return {
    items: priced,
    count,
    pairs,
    subtotal: fromPaise(subtotalPaise),
    discount: fromPaise(discountPaise),
    shipping: 0,
    total: fromPaise(subtotalPaise - discountPaise),
    needsOneMore: count > 0 && count % 2 === 1,
    nextPairSaving: fromPaise(Math.round(cheapestPaise * (OFFER.percent / 100))),
  };
}

/** Price of a single unit after the offer (what one item costs when bought as part of a pair). */
export const offerUnitPrice = (price) => Math.round(price * (1 - OFFER.percent / 100) * 100) / 100;
