import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { load, save } from '../lib/persisted.js';

const KEY = 'kidswear.wishlist.v1';
const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [handles, setHandles] = useState(() => load(KEY, []));
  useEffect(() => {
    save(KEY, handles);
  }, [handles]);

  const toggle = useCallback((handle) => {
    setHandles((h) => (h.includes(handle) ? h.filter((x) => x !== handle) : [...h, handle]));
  }, []);
  const remove = useCallback((handle) => setHandles((h) => h.filter((x) => x !== handle)), []);

  const value = useMemo(() => ({ handles, count: handles.length, has: (h) => handles.includes(h), toggle, remove }), [handles, toggle, remove]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => useContext(WishlistContext);
