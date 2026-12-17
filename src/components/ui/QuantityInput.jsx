import { Minus, Plus } from 'lucide-react';
import styles from './QuantityInput.module.css';

/** Quantity stepper: − value +. `name` adds context to the accessible button labels. */
export default function QuantityInput({
  value, onChange, min = 1, max = 10, name = '', size = 'md', disabled = false, ariaLabel,
}) {
  const suffix = name ? ` for ${name}` : '';
  return (
    <div className={`${styles.qty} ${size === 'sm' ? styles.sm : ''}`} role="group" aria-label={ariaLabel || `Quantity${suffix}`}>
      <button
        type="button"
        className={styles.btn}
        onClick={() => onChange(value - 1)}
        disabled={disabled || value <= min}
        aria-label={`Decrease quantity${suffix}`}
      >
        <Minus size={size === 'sm' ? 13 : 16} strokeWidth={1.75} aria-hidden />
      </button>
      <span className={styles.value} aria-live="polite">{value}</span>
      <button
        type="button"
        className={styles.btn}
        onClick={() => onChange(value + 1)}
        disabled={disabled || value >= max}
        aria-label={`Increase quantity${suffix}`}
      >
        <Plus size={size === 'sm' ? 13 : 16} strokeWidth={1.75} aria-hidden />
      </button>
    </div>
  );
}
