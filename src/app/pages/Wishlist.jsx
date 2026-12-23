import { Heart, ShoppingBag } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import ProductGrid from '../../components/shop/ProductGrid.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { productByHandle } from '../../data/products/products.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Wishlist.module.css';

export default function Wishlist() {
  usePageTitle('Wishlist');
  const wishlist = useWishlist();
  const cart = useCart();
  const items = wishlist.handles.map((h) => productByHandle[h]).filter(Boolean);

  const addAll = () => {
    let added = 0;
    items.forEach((p) => {
      const size = p.sizes.find((s) => s.available);
      if (size) {
        cart.add(p.handle, size.label, 1);
        added += 1;
      }
    });
    if (added > 0) cart.setOpen(true);
  };

  return (
    <div className={`container ${styles.page}`}>
      <header ref={revealGroup} className={styles.head}>
        <h1 className={styles.title}>My Wishlist</h1>
        <p className={styles.count} aria-live="polite">
          {items.length === 0 ? 'Save your favourites and find them here anytime.' : `${items.length} saved ${items.length === 1 ? 'item' : 'items'} · saved in this browser`}
        </p>
      </header>

      {items.length === 0 ? (
        <div ref={revealGroup} className={styles.empty}>
          <span className={styles.icon} aria-hidden><Heart size={34} strokeWidth={1.3} /></span>
          <h2 className={styles.emptyTitle}>Your wishlist is empty</h2>
          <p className={styles.emptyText}>Tap the heart on any product to keep it here for later.</p>
          <Button to="/collections/all">Discover products</Button>
        </div>
      ) : (
        <>
          <div ref={reveal} className={styles.actions}>
            <Button onClick={addAll}><ShoppingBag size={16} strokeWidth={1.75} aria-hidden /> Add all to bag</Button>
            <p className={styles.hint}>Each item is added in the first available size. You can change sizes in the cart&apos;s product page.</p>
          </div>
          <div className={styles.gridWrap}>
            <ProductGrid products={items} label="Wishlist products" />
          </div>
        </>
      )}
    </div>
  );
}
