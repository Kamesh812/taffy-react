import ProductCard from '../ui/ProductCard.jsx';
import { reveal } from '../../lib/reveal.js';
import styles from './ProductGrid.module.css';

/** Responsive product grid: 4 columns ≥1068px, 3 at 768–1067px, 2 on mobile. */
export default function ProductGrid({ products, label, eagerCount = 4 }) {
  return (
    <ul className={styles.grid} aria-label={label}>
      {products.map((p, i) => (
        <li key={p.handle} ref={reveal} className={styles.cell}>
          <ProductCard product={p} eager={i < eagerCount} />
        </li>
      ))}
    </ul>
  );
}
