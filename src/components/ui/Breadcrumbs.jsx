import { Link } from 'react-router-dom';
import styles from './Breadcrumbs.module.css';

/**
 * Breadcrumb trail. items: [{ label, to? }]. The last item is the current page.
 * tone="light" is for use over banner photos.
 */
export default function Breadcrumbs({ items, tone = 'dark', className = '' }) {
  return (
    <nav aria-label="Breadcrumb" className={`${styles.nav} ${tone === 'light' ? styles.light : ''} ${className}`}>
      <ol className={styles.list}>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${it.label}-${i}`} className={styles.item}>
              {it.to && !last ? <Link to={it.to} className={styles.link}>{it.label}</Link> : <span aria-current={last ? 'page' : undefined}>{it.label}</span>}
              {!last && <span className={styles.sep} aria-hidden>/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
