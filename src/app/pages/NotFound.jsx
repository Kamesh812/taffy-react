import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { revealGroup } from '../../lib/reveal.js';
import styles from './NotFound.module.css';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section ref={revealGroup} className={`container ${styles.wrap}`}>
      <p className={styles.code} aria-hidden>404</p>
      <h1 className={styles.title}>This page took a detour</h1>
      <p className={styles.text}>The page you are looking for doesn&apos;t exist or may have moved. Let&apos;s get you back to something cute.</p>
      <div className={styles.actions}>
        <Button to="/">Back to home</Button>
        <Button to="/collections/all" variant="outline">Shop all</Button>
      </div>
      <p className={styles.links}>
        Looking for something? Try the <Link to="/collections">collections</Link>, your <Link to="/cart">cart</Link> or the <Link to="/pages/faq">FAQ</Link>.
      </p>
    </section>
  );
}
