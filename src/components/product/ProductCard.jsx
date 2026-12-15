import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { formatPrice } from '../../data/products.js';
import Img from '../common/Img.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import styles from './ProductCard.module.css';

/**
 * Reference card: 2:3 image (secondary image fades in on hover, with image dots), 40px heart,
 * vendor line, 2-line title, price (optional "FROM" prefix).
 */
// 4 per row ≥1068px, 2 per row below
const SIZES = '(min-width: 1068px) 24vw, (min-width: 768px) 45vw, 46vw';

export default function ProductCard({ product, eager = false }) {
  const wishlist = useWishlist();
  const saved = wishlist.has(product.handle);
  const href = `/products/${product.handle}`;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link to={href} className={styles.imageLink} tabIndex={-1}>
          <Img className={styles.primary} src={product.images[0]} alt={product.title} sizes={SIZES} priority={eager} maxWidth={1080} />
          <Img className={styles.secondary} src={product.images[1]} alt="" sizes={SIZES} maxWidth={1080} />
        </Link>
        <ul className={styles.dots} aria-hidden>
          {product.images.map((src, i) => <li key={src} className={i === 1 ? styles.dotActive : ''} />)}
        </ul>
        <button
          className={`${styles.heart} ${saved ? styles.saved : ''}`}
          onClick={() => wishlist.toggle(product.handle)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
        >
          <Heart size={20} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className={styles.info}>
        <span className={styles.vendor}>{product.vendor}</span>
        <Link to={href} className={styles.title}>{product.title}</Link>
        <div className={styles.price}>
          {product.priceFrom && <span className={styles.from}>From </span>}
          <span>{formatPrice(product.price)}</span>
        </div>
      </div>
    </article>
  );
}
