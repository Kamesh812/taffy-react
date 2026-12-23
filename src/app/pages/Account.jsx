import { Link } from 'react-router-dom';
import { ClipboardList, Heart, MapPin } from 'lucide-react';
import { useAccount } from '../../context/AccountContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Account.module.css';

export default function Account() {
  usePageTitle('My account');
  const { user, orders, addresses } = useAccount();
  const wishlist = useWishlist();

  return (
    <section aria-labelledby="account-overview-title">
      <h2 id="account-overview-title" className={styles.panelTitle}>Overview</h2>
      <p className={styles.panelSub}>A quick look at your demo account activity.</p>

      <div ref={revealGroup} className={styles.statGrid}>
        <Link to="/account/orders" className={styles.statCard}>
          <span className={styles.statIcon} aria-hidden><ClipboardList size={17} strokeWidth={1.6} /></span>
          <span className={styles.statNum}>{orders.length}</span>
          <span className={styles.statLabel}>Demo {orders.length === 1 ? 'order' : 'orders'} placed</span>
        </Link>
        <Link to="/account/addresses" className={styles.statCard}>
          <span className={styles.statIcon} aria-hidden><MapPin size={17} strokeWidth={1.6} /></span>
          <span className={styles.statNum}>{addresses.length}</span>
          <span className={styles.statLabel}>Saved {addresses.length === 1 ? 'address' : 'addresses'}</span>
        </Link>
        <Link to="/wishlist" className={styles.statCard}>
          <span className={styles.statIcon} aria-hidden><Heart size={17} strokeWidth={1.6} /></span>
          <span className={styles.statNum}>{wishlist.count}</span>
          <span className={styles.statLabel}>Wishlist {wishlist.count === 1 ? 'item' : 'items'}</span>
        </Link>
      </div>

      <div ref={reveal} className={styles.infoBox}>
        <h3>Your details</h3>
        <dl className={styles.dl}>
          <div><dt>Name</dt><dd>{user.name}</dd></div>
          <div><dt>Email</dt><dd>{user.email}</dd></div>
          <div><dt>Phone</dt><dd>{user.phone || 'Not added'}</dd></div>
        </dl>
        <p className={styles.note}>
          This is a demo account stored in this browser only (localStorage). Real logins, order history and saved
          addresses need a backend — see the project README for the backend-dependent list.
        </p>
      </div>
    </section>
  );
}
