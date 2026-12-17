import { Link } from 'react-router-dom';
import { BadgePercent, ShoppingBag, Trash2 } from 'lucide-react';
import SideDrawer from '../ui/SideDrawer.jsx';
import Button from '../ui/Button.jsx';
import QuantityInput from '../ui/QuantityInput.jsx';
import Img from '../media/Img.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { formatPrice } from '../../utils/format.js';
import styles from './CartDrawer.module.css';

function offerMessage({ count, pairs, needsOneMore, nextPairSaving }) {
  if (!count) return '';
  if (pairs > 0 && needsOneMore) {
    return `Buy 2 Get 40% Off applied on ${pairs === 1 ? '1 pair' : `${pairs} pairs`}. Add 1 more item to save up to ${formatPrice(nextPairSaving)} more.`;
  }
  if (pairs > 0) return `Buy 2 Get 40% Off applied on ${pairs === 1 ? '1 pair' : `${pairs} pairs`}.`;
  return `Add 1 more item to unlock 40% off (up to ${formatPrice(nextPairSaving)} off the cheaper item).`;
}

/** Slide-in cart drawer (right). Mounted once in SiteLayout; opens when CartContext.open is true. */
export default function CartDrawer() {
  const cart = useCart();
  const { open, setOpen, totals } = cart;
  const close = () => setOpen(false);
  const { items, count, pairs, subtotal, discount, total } = totals;
  const message = offerMessage(totals);

  const footer = count > 0 ? (
    <div className={styles.summary}>
      <div className={styles.sumRow}><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
      {discount > 0 && (
        <div className={`${styles.sumRow} ${styles.discount}`}>
          <span>Buy 2 Get 40% Off</span>
          <span>− {formatPrice(discount)}</span>
        </div>
      )}
      <div className={`${styles.sumRow} ${styles.total}`}><span>Total</span><span>{formatPrice(total)}</span></div>
      <p className={styles.tax}>Tax included. Free shipping on prepaid orders. Demo checkout — no payment is taken.</p>
      <div className={styles.actions}>
        <Button to="/checkout" onClick={close} block>Checkout</Button>
        <Button to="/cart" variant="outline" onClick={close} block>View cart</Button>
      </div>
    </div>
  ) : null;

  return (
    <SideDrawer open={open} onClose={close} side="right" title={`Your cart (${count})`} titleId="cart-drawer-title" footer={footer}>
      {count === 0 ? (
        <div className={styles.empty}>
          <ShoppingBag size={42} strokeWidth={1.2} aria-hidden />
          <p className={styles.emptyTitle}>Your cart is empty</p>
          <p className={styles.emptyText}>Ready to find your new favorite products?</p>
          <Button to="/collections/all" onClick={close}>Continue shopping</Button>
        </div>
      ) : (
        <>
          <p className={`${styles.offer} ${pairs > 0 ? styles.offerOn : ''}`}>
            <BadgePercent size={16} strokeWidth={1.75} aria-hidden />
            <span>{message}</span>
          </p>
          <ul className={styles.list}>
            {items.map((it) => (
              <li key={`${it.handle}-${it.size}`} className={styles.line}>
                <Link to={`/products/${it.handle}`} className={styles.thumb} onClick={close} tabIndex={-1}>
                  <Img src={it.product.images[0]} alt={it.product.title} sizes="72px" maxWidth={320} />
                </Link>
                <div className={styles.info}>
                  <Link to={`/products/${it.handle}`} className={styles.name} onClick={close}>{it.product.title}</Link>
                  <p className={styles.meta}>Size: {it.size}</p>
                  <div className={styles.controls}>
                    <QuantityInput value={it.qty} onChange={(q) => cart.setQty(it.handle, it.size, q)} size="sm" name={`${it.product.title} (${it.size})`} />
                    <span className={styles.price}>{formatPrice(it.lineTotal)}</span>
                  </div>
                  <button
                    type="button"
                    className={styles.remove}
                    onClick={() => cart.remove(it.handle, it.size)}
                    aria-label={`Remove ${it.product.title} (${it.size}) from cart`}
                  >
                    <Trash2 size={13} strokeWidth={1.5} aria-hidden /> Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </SideDrawer>
  );
}
