import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { load, save } from '../lib/persisted.js';
import { productByHandle } from '../data/products/products.js';

const KEY = 'kidswear.cart.v1';
const CartContext = createContext(null);

/**
 * Cart lines: { handle, size, qty }. Prices are always read from the catalogue, never stored.
 * The "Buy 2 Get 40% Off" rule is applied in Phase 4 (cart totals); `open` drives the cart drawer.
 */
export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => load(KEY, []).filter((l) => productByHandle[l.handle]));
  const [open, setOpen] = useState(false);
  useEffect(() => {
    save(KEY, lines);
  }, [lines]);

  const add = useCallback((handle, size, qty = 1) => {
    setLines((ls) => {
      const i = ls.findIndex((l) => l.handle === handle && l.size === size);
      if (i === -1) return [...ls, { handle, size, qty }];
      const next = [...ls];
      next[i] = { ...next[i], qty: Math.min(10, next[i].qty + qty) };
      return next;
    });
  }, []);
  const setQty = useCallback((handle, size, qty) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => !(l.handle === handle && l.size === size)) : ls.map((l) => (l.handle === handle && l.size === size ? { ...l, qty: Math.min(10, qty) } : l))));
  }, []);
  const remove = useCallback((handle, size) => setLines((ls) => ls.filter((l) => !(l.handle === handle && l.size === size))), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    return { lines, count, add, setQty, remove, clear, open, setOpen };
  }, [lines, add, setQty, remove, clear, open]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
