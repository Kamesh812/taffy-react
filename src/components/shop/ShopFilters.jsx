import { AGE_GROUPS } from '../../data/products/products.js';
import { formatPrice } from '../../utils/format.js';
import { EMPTY_FILTERS } from '../../lib/shop.js';
import Button from '../ui/Button.jsx';
import styles from './ShopFilters.module.css';

const GENDERS = [
  { value: 'girls', label: 'Girls' },
  { value: 'boys', label: 'Boys' },
];

/**
 * Filter controls used inside the side drawer on collection and search pages.
 * Draft state is owned by the page: edits call onChange(next); Clear resets the draft; Apply commits it.
 */
export default function ShopFilters({ products, value, onChange, onClear, onApply }) {
  const set = (patch) => onChange({ ...value, ...patch });
  const toggleList = (key, item) => {
    const list = value[key];
    set({ [key]: list.includes(item) ? list.filter((x) => x !== item) : [...list, item] });
  };

  const count = (fn) => products.filter(fn).length;
  const highest = products.reduce((m, p) => Math.max(m, p.price), 0);
  const groups = [
    { key: 'stock', title: 'Stock', options: [{ value: 'in', label: 'In stock', count: count((p) => p.sizes.some((s) => s.available)) }] },
    { key: 'gender', title: 'Gender', options: GENDERS.map((g) => ({ ...g, count: count((p) => p.gender === g.value) })) },
    { key: 'size', title: 'Size (Age Group)', options: AGE_GROUPS.map((a) => ({ value: a, label: a, count: count((p) => p.sizes.some((s) => s.available && s.label === a)) })) },
  ];

  return (
    <div className={styles.wrap}>
      {groups.map((group) => (
        <fieldset key={group.key} className={styles.group}>
          <legend className={styles.legend}>{group.title}</legend>
          <ul className={styles.options}>
            {group.options.map((opt) => {
              const id = `filter-${group.key}-${String(opt.value).replace(/\s+/g, '-')}`;
              const checked = group.key === 'stock'
                ? value.inStock
                : value[group.key === 'gender' ? 'genders' : 'sizes'].includes(opt.value);
              const disabled = group.key !== 'stock' && opt.count === 0;
              return (
                <li key={opt.value}>
                  <label htmlFor={id} className={`${styles.option} ${disabled ? styles.disabled : ''}`}>
                    <input
                      id={id}
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => {
                        if (group.key === 'stock') set({ inStock: !value.inStock });
                        else if (group.key === 'gender') toggleList('genders', opt.value);
                        else toggleList('sizes', opt.value);
                      }}
                    />
                    <span className={styles.optLabel}>{opt.label}</span>
                    <span className={styles.optCount}>({opt.count})</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}

      <fieldset className={styles.group}>
        <legend className={styles.legend}>Price</legend>
        <p className={styles.hint}>The highest price is {formatPrice(highest)}</p>
        <div className={styles.priceRow}>
          <label className={styles.priceField}>
            <span className="visually-hidden">Minimum price</span>
            <span className={styles.currency} aria-hidden>Rs.</span>
            <input
              type="number"
              inputMode="numeric"
              min="0"
              placeholder="Min"
              value={value.min}
              onChange={(e) => set({ min: e.target.value === '' ? '' : Math.max(0, Number(e.target.value)) })}
            />
          </label>
          <span className={styles.dash} aria-hidden>–</span>
          <label className={styles.priceField}>
            <span className="visually-hidden">Maximum price</span>
            <span className={styles.currency} aria-hidden>Rs.</span>
            <input
              type="number"
              inputMode="numeric"
              min="0"
              placeholder="Max"
              value={value.max}
              onChange={(e) => set({ max: e.target.value === '' ? '' : Math.max(0, Number(e.target.value)) })}
            />
          </label>
        </div>
      </fieldset>

      <div className={styles.actions}>
        <Button variant="outline" onClick={onClear} disabled={JSON.stringify(value) === JSON.stringify(EMPTY_FILTERS)}>Clear</Button>
        <Button onClick={onApply}>Apply</Button>
      </div>
    </div>
  );
}
