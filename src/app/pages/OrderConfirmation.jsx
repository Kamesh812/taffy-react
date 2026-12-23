import { Link, useParams } from 'react-router-dom';
import { BadgeCheck } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Img from '../../components/media/Img.jsx';
import { useAccount } from '../../context/AccountContext.jsx';
import { productByHandle } from '../../data/products/products.js';
import { formatPrice, formatDate } from '../../utils/format.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { revealGroup } from '../../lib/reveal.js';
import styles from './Checkout.module.css';

/** Read-only view of a recorded demo order, linked as /order/:id. */
export default function OrderConfirmation() {
  const { id } = useParams();
  const { getOrder, isLoggedIn } = useAccount();
  const order = getOrder(id);
  usePageTitle(order ? `Demo order ${order.id}` : 'Order not found');

  if (!order) {
    return (
      <div ref={revealGroup} className={`container ${styles.confirm}`}>
        <h1 className={styles.confirmTitle}>Order not found</h1>
        <p className={styles.confirmLead}>
          Demo orders are stored only in the browser where they were placed. We couldn&apos;t find order{' '}
          <strong>{id}</strong> here. <Link to="/collections/all">Continue shopping</Link> or check{' '}
          <Link to="/account/orders">your account</Link>.
        </p>
        <div className={styles.confirmActions}>
          <Button to="/">Back to home</Button>
        </div>
      </div>
    );
  }

  const a = order.address || {};
  return (
    <div ref={revealGroup} className={`container ${styles.confirm}`}>
      <span className={styles.confirmIcon} aria-hidden><BadgeCheck size={34} strokeWidth={1.5} /></span>
      <h1 className={styles.confirmTitle}>Demo order</h1>
      <p className={styles.confirmLead} role="note">
        <strong>This is a demonstration only.</strong> No payment was taken and nothing will be shipped. This demo order
        is saved in this browser (localStorage) only.
      </p>

      <div className={styles.confirmCard}>
        <div className={styles.confirmTop}>
          <div>
            <p className={styles.confirmNo}>Order {order.id}</p>
            <p className={styles.confirmDate}>Placed {formatDate(order.createdAt)}</p>
          </div>
          <span className={styles.status}>Demo</span>
        </div>

        <ul className={styles.confirmItems}>
          {order.items.map((it) => {
            const p = productByHandle[it.handle];
            return (
              <li key={`${it.handle}-${it.size}`} className={styles.cItem}>
                {p ? <Img src={p.images[0]} alt={p.title} ratio={[2, 3]} sizes="56px" maxWidth={320} className={styles.cThumb} /> : <span />}
                <div className={styles.cInfo}>
                  {p ? <Link to={`/products/${it.handle}`} className={styles.cTitle}>{p.title}</Link> : <span className={styles.cTitle}>{it.handle}</span>}
                  <span className={styles.cMeta}>Size: {it.size} · Qty: {it.qty}</span>
                </div>
                <span className={styles.cPrice}>{formatPrice(it.payable ?? it.lineTotal)}</span>
              </li>
            );
          })}
        </ul>

        <dl className={styles.cTotals}>
          <div><dt>Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
          {order.discount > 0 && <div className={styles.cDiscount}><dt>Buy 2 Get 40% Off</dt><dd>− {formatPrice(order.discount)}</dd></div>}
          <div><dt>Shipping{order.payment === 'cod' ? ' (Cash on Delivery)' : ''}</dt><dd>{order.shipping > 0 ? formatPrice(order.shipping) : 'Free'}</dd></div>
          <div className={styles.cGrand}><dt>Total</dt><dd>{formatPrice(order.total)}</dd></div>
        </dl>

        <div className={styles.confirmCols}>
          <div>
            <h2>Delivery address</h2>
            <p>{a.name}</p>
            <p>{a.line1}{a.line2 ? `, ${a.line2}` : ''}</p>
            <p>{a.city}, {a.state} – {a.pin}</p>
            <p>Phone: {order.phone} · Email: {order.email}</p>
          </div>
          <div>
            <h2>Payment method</h2>
            <p>{order.payment === 'cod' ? 'Cash on Delivery — ₹100 shipping fee (demo, nothing is collected)' : 'Prepaid — card / UPI (demo, nothing was charged)'}</p>
            <h2 style={{ marginTop: 12 }}>Status</h2>
            <p>Demo order — not a real purchase</p>
          </div>
        </div>
      </div>

      <div className={styles.confirmActions}>
        {isLoggedIn ? (
          <Button to={`/account/orders/${order.id}`}>View in my account</Button>
        ) : (
          <Button to="/account/login" variant="outline">Log in to My Account</Button>
        )}
        <Button to="/collections/all" variant={isLoggedIn ? 'outline' : 'primary'}>Continue shopping</Button>
      </div>
    </div>
  );
}
