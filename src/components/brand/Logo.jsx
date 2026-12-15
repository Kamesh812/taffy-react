import brand from '../../config/brand.js';
import styles from './Logo.module.css';

/**
 * Placeholder wordmark: Syne 600 in the reference's brand pink.
 * Set brand.logo.image in src/config/brand.js to swap in a real logo file.
 */
export default function Logo({ className = '' }) {
  if (brand.logo.image) {
    return <img src={brand.logo.image} alt={brand.logo.alt} className={`${styles.image} ${className}`} />;
  }
  return (
    <span className={`${styles.wordmark} ${className}`} aria-label={brand.logo.alt}>
      {brand.name}
    </span>
  );
}
