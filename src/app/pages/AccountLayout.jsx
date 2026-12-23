import { Outlet } from 'react-router-dom';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import AccountNav from '../../components/account/AccountNav.jsx';
import { useAccount } from '../../context/AccountContext.jsx';
import { reveal } from '../../lib/reveal.js';
import styles from './Account.module.css';

/** Shell for /account/* pages (protected by RequireAuth in App.jsx). */
export default function AccountLayout() {
  const { user } = useAccount();
  return (
    <div className={`container ${styles.accountPage}`}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'My Account' }]} />
      <header ref={reveal} className={styles.accountHead}>
        <div className={styles.accountTitleRow}>
          <h1 className={styles.accountTitle}>My Account</h1>
          <span className={styles.demoBadge}>Demo account</span>
        </div>
        <p className={styles.accountHi}>Hi, {user?.name}. Signed in as {user?.email}.</p>
      </header>
      <div className={styles.accountGrid}>
        <AccountNav />
        <div className={styles.accountMain}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
