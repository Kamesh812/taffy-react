import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import MobileDrawer from './MobileDrawer.jsx';
import SearchOverlay from './SearchOverlay.jsx';
import { mainMenu } from '../../data/navigation/navigation.js';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import styles from './Header.module.css';

function Count({ n }) {
  // The key remounts the badge when the number changes, which replays its pop animation
  return <span key={n} className={styles.count} aria-hidden>{n}</span>;
}

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const cart = useCart();
  const wishlist = useWishlist();

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <button className={`${styles.icon} ${styles.burger}`} onClick={() => setDrawerOpen(true)} aria-label="Open menu">
            <Menu size={22} strokeWidth={1.5} />
          </button>

          <Link to="/" className={styles.logo} aria-label="Home">
            <Logo />
          </Link>

          <nav className={styles.nav} aria-label="Main">
            <ul className={styles.menu}>
              {mainMenu.map((item) => (
                <li key={item.label} className={styles.menuItem}>
                  <NavLink to={item.href} className={`${styles.link} ${item.children ? styles.hasChildren : ''}`}>
                    {item.label}
                    {item.children && <ChevronDown className={styles.chev} size={12} strokeWidth={1.75} aria-hidden />}
                  </NavLink>
                  {item.children && (
                    <ul className={styles.dropdown}>
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link to={c.href} className={styles.dropLink}>{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <button className={styles.icon} onClick={() => setSearchOpen(true)} aria-label="Search">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link to="/wishlist" className={styles.icon} aria-label={`Wishlist, ${wishlist.count} items`}>
              <Heart size={20} strokeWidth={1.5} />
              <Count n={wishlist.count} />
            </Link>
            <Link to="/cart" className={styles.icon} aria-label={`Cart, ${cart.count} items`}>
              <ShoppingBag size={20} strokeWidth={1.5} />
              <Count n={cart.count} />
            </Link>
          </div>
        </div>
      </header>
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
