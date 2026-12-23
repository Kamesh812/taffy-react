import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { SORT_OPTIONS } from '../../lib/shop.js';
import { reveal } from '../../lib/reveal.js';
import styles from './ShopToolbar.module.css';

/**
 * Row above a product grid: "Filter and sort" button on the left, sort <select> + product count on the right.
 * Matches the reference (Syne 600 12px uppercase, 1.2px tracking; select 14px).
 */
export default function ShopToolbar({ count, sort, onSort, onOpenFilters, activeFilters = 0, sortOptions = SORT_OPTIONS, countLabel }) {
  return (
    <div ref={reveal} className={styles.bar}>
      {onOpenFilters ? (
        <button type="button" className={styles.filterBtn} onClick={onOpenFilters} aria-haspopup="dialog">
          <SlidersHorizontal size={15} strokeWidth={1.75} aria-hidden />
          <span>Filter and sort</span>
          {activeFilters > 0 && <span className={styles.badge}>{activeFilters}</span>}
        </button>
      ) : <span />}

      <div className={styles.right}>
        <label className={styles.sort}>
          <span className="visually-hidden">Sort by</span>
          <select value={sort} onChange={(e) => onSort(e.target.value)}>
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <ChevronDown size={14} strokeWidth={1.75} aria-hidden />
        </label>
        <span className={styles.count} aria-live="polite">{countLabel || `${count} ${count === 1 ? 'product' : 'products'}`}</span>
      </div>
    </div>
  );
}
