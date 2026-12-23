import { Link, useParams } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';
import Img from '../../components/media/Img.jsx';
import { useAccount } from '../../context/AccountContext.jsx';
import { productByHandle } from '../../data/products/products.js';
import { formatPrice, formatDate } from '../../utils/format.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Account.module.css';

export default function OrderDetail() {
  const { id } = useParams();
  const { getOrder } = useAccount();
  const order = getOrder(id);
  usePageTitle(order ? `Order ${order.id}` : 'Order not found');

  if (!order) {
    return (
      <section>
        <div ref={reveal} className={styles.emptyPanel}>
          <h2>Order not found</h2>
          <p>We couldn&apos;t find a demo order with that number in this browser.</p>
          <Button to="/account/orders" variant="outline">Back to orders</Button>
        </div>
      </section>
    );
  }

  const a = order.address || {};
  const itemCount = order.items.reduce((n, it) => n + it.qty, 0);

  return (
    <section aria-labelledby="order-detail-title">
      <p><Link to="/account/orders" className={styles.orderLink}>← Back to orders</Link></p>
      <div className={styles.accountTitleRow} style={{ marginTop: 14 }}>
        <h2 id="order-detail-title" className={styles.panelTitle}>Order {order.id}</h2>
        <span className={styles.orderStatus}>Demo order</span>
      </div>
      <p className={styles.panelSub}>Placed {formatDate(order.createdAt)} · {itemCount} {itemCount === 1 ? 'item' : 'items'} · Recorded in this browser only</p>

      <div className={styles.detailGrid}>
        <div>
          <ul ref={revealGroup} className={styles.detailItems}>
            {order.items.map((it) => {
              const p = productByHandle[it.handle];
              return (
                <li key={`${it.handle}-${it.size}`} className={styles.detailLine}>
                  {p ? <Img src={p.images[0]} alt={p.title} ratio={[2, 3]} sizes="64px" maxWidth={320} /> : <span />}
                  <div>
                    {p ? <Link to={`/products/${it.handle}`} className={styles.detailTitle}>{p.title}</Link> : <span>{it.handle}</span>}
                    <p className={styles.detailMeta}>Size: {it.size} · Qty: {it.qty} · {formatPrice(it.unitPrice)} each</p>
                    {it.discount > 0 && <p className={`${styles.detailMeta} ${styles.discountText}`}>Buy 2 Get 40% Off: − {formatPrice(it.discount)}</p>}
                  </div>
                  <div className={styles.detailPrice}>
                    {it.discount > 0 && <s style={{ display: 'block', opacity: 0.55, fontSize: 12 }}>{formatPrice(it.lineTotal)}</s>}
                    {formatPrice(it.payable ?? it.lineTotal)}
                  </div>
                </li>
              );
            })}
          </ul>

          <dl ref={reveal} className={styles.totals}>
            <div><dt>Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
            {order.discount > 0 && <div className={styles.discountText}><dt>Buy 2 Get 40% Off</dt><dd>− {formatPrice(order.discount)}</dd></div>}
            <div><dt>Shipping{order.payment === 'cod' ? ' (COD)' : ''}</dt><dd>{order.shipping > 0 ? formatPrice(order.shipping) : 'Free'}</dd></div>
            <div className={styles.grand}><dt>Total</dt><dd>{formatPrice(order.total)}</dd></div>
          </dl>
        </div>

        <div>
          <div ref={reveal} className={styles.detailBox}>
            <h3>Shipping address</h3>
            <p>{a.name}</p>
            <p>{a.line1}{a.line2 ? `, ${a.line2}` : ''}</p>
            <p>{a.city}, {a.state} – {a.pin}</p>
            <p>Phone: {order.phone || a.phone}</p>
            {order.email && <p>Email: {order.email}</p>}
          </div>
          <div ref={reveal} className={styles.detailBox}>
            <h3>Payment</h3>
            <p>{order.payment === 'cod' ? 'Cash on Delivery (₹100 shipping fee) — demo only' : 'Prepaid — demo only, no payment was processed'}</p>
          </div>
          <div ref={reveal} className={styles.detailBox}>
            <h3>Status</h3>
            <p><strong>Demo order — not a real purchase.</strong> Nothing was charged and nothing will be shipped. Real order tracking needs a backend or e-commerce platform.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
