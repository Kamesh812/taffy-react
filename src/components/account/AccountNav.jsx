import { startTransition } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ClipboardList, Heart, LayoutDashboard, LogOut, MapPin } from 'lucide-react';
import { useAccount } from '../../context/AccountContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import styles from '../../app/pages/Account.module.css';

/** Side navigation for the demo account area. */
export default function AccountNav() {
  const { logout } = useAccount();
  const wishlist = useWishlist();
  const navigate = useNavigate();
  const cls = ({ isActive }) => `${styles.navLink} ${isActive ? styles.navActive : ''}`;

  // Navigate and clear the session in the same transition so React commits both together;
  // clearing the session first would let RequireAuth bounce to /account/login.
  const signOut = () => {
    startTransition(() => {
      navigate('/', { replace: true });
      logout();
    });
  };

  return (
    <nav className={styles.sideNav} aria-label="Account">
      <NavLink to="/account" end className={cls}><LayoutDashboard size={17} strokeWidth={1.6} aria-hidden /> Overview</NavLink>
      <NavLink to="/account/orders" className={cls}><ClipboardList size={17} strokeWidth={1.6} aria-hidden /> Orders</NavLink>
      <NavLink to="/account/addresses" className={cls}><MapPin size={17} strokeWidth={1.6} aria-hidden /> Addresses</NavLink>
      <Link to="/wishlist" className={styles.navLink}><Heart size={17} strokeWidth={1.6} aria-hidden /> Wishlist ({wishlist.count})</Link>
      <button type="button" className={styles.navLink} onClick={signOut}><LogOut size={17} strokeWidth={1.6} aria-hidden /> Log out</button>
    </nav>
  );
}
