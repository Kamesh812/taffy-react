import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { load, save } from '../lib/persisted.js';
import { productByHandle, MAX_QTY } from '../data/products/products.js';
import { priceCart } from '../lib/cart.js';

const KEY = 'kidswear.cart.v1';
const RECENT_KEY = 'kidswear.recent.v1';
const RECENT_MAX = 8;
const CartContext = createContext(null);

// Keep only lines whose product and size still exist; clamp quantities.
const clean = (raw) => (Array.isArray(raw) ? raw : [])
  .filter((l) => l && productByHandle[l.handle] && typeof l.size === 'string')
  .map((l) => ({ handle: l.handle, size: l.size, qty: Math.min(MAX_QTY, Math.max(1, Math.round(Number(l.qty) || 1))) }));

const cleanRecent = (raw) => (Array.isArray(raw) ? raw : []).filter((h) => typeof h === 'string' && productByHandle[h]).slice(0, RECENT_MAX);

/**
 * Cart lines: { handle, size, qty }. Prices are always read from the catalogue, never stored.
 * `totals` is priced by src/lib/cart.js (subtotal, Buy 2 Get 40% Off discount, total).
 * `open` drives the cart drawer. `recent` is the recently-viewed product list (handles, newest first).
 */
export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => clean(load(KEY, [])));
  const [recent, setRecent] = useState(() => cleanRecent(load(RECENT_KEY, [])));
  const [open, setOpen] = useState(false);
  useEffect(() => {
    save(KEY, lines);
  }, [lines]);
  useEffect(() => {
    save(RECENT_KEY, recent);
  }, [recent]);

  const add = useCallback((handle, size, qty = 1) => {
    setLines((ls) => {
      const i = ls.findIndex((l) => l.handle === handle && l.size === size);
      if (i === -1) return [...ls, { handle, size, qty: Math.min(MAX_QTY, Math.max(1, qty)) }];
      const next = [...ls];
      next[i] = { ...next[i], qty: Math.min(MAX_QTY, next[i].qty + qty) };
      return next;
    });
  }, []);
  const setQty = useCallback((handle, size, qty) => {
    setLines((ls) => (qty <= 0
      ? ls.filter((l) => !(l.handle === handle && l.size === size))
      : ls.map((l) => (l.handle === handle && l.size === size ? { ...l, qty: Math.min(MAX_QTY, qty) } : l))));
  }, []);
  const remove = useCallback((handle, size) => setLines((ls) => ls.filter((l) => !(l.handle === handle && l.size === size))), []);
  const clear = useCallback(() => setLines([]), []);
  const markViewed = useCallback((handle) => {
    if (!productByHandle[handle]) return;
    setRecent((r) => [handle, ...r.filter((h) => h !== handle)].slice(0, RECENT_MAX));
  }, []);

  const totals = useMemo(() => priceCart(lines), [lines]);

  const value = useMemo(() => ({
    lines, count: totals.count, add, setQty, remove, clear, open, setOpen, totals, recent, markViewed,
  }), [lines, totals, add, setQty, remove, clear, open, recent, markViewed]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
