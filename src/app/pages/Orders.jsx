import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';
import Img from '../../components/media/Img.jsx';
import { useAccount } from '../../context/AccountContext.jsx';
import { productByHandle } from '../../data/products/products.js';
import { formatPrice, formatDate } from '../../utils/format.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal } from '../../lib/reveal.js';
import styles from './Account.module.css';

export default function Orders() {
  usePageTitle('Order history');
  const { orders } = useAccount();

  return (
    <section aria-labelledby="orders-title">
      <h2 id="orders-title" className={styles.panelTitle}>Order history</h2>
      <p className={styles.panelSub}>Demo orders placed in this browser show up here.</p>

      {orders.length === 0 ? (
        <div ref={reveal} className={styles.emptyPanel} style={{ marginTop: 18 }}>
          <h2>No orders yet</h2>
          <p>When you place a demo order at checkout, it will be saved here in this browser.</p>
          <Button to="/collections/all">Start shopping</Button>
        </div>
      ) : (
        <div style={{ marginTop: 18 }}>
          {orders.map((o) => (
            <article ref={reveal} key={o.id} className={styles.orderCard}>
              <div className={styles.orderTop}>
                <div>
                  <p className={styles.orderId}>Order {o.id}</p>
                  <p className={styles.orderDate}>Placed {formatDate(o.createdAt)} · {o.items.reduce((n, it) => n + it.qty, 0)} items</p>
                </div>
                <span className={styles.orderStatus}>Demo order</span>
              </div>
              <div className={styles.orderThumbs}>
                {o.items.slice(0, 5).map((it) => {
                  const p = productByHandle[it.handle];
                  return p ? (
                    <Img key={`${it.handle}-${it.size}`} src={p.images[0]} alt={p.title} ratio={[2, 3]} sizes="54px" maxWidth={320} />
                  ) : null;
                })}
              </div>
              <div className={styles.orderBottom}>
                <span>Total: <strong>{formatPrice(o.total)}</strong> · {o.payment === 'cod' ? 'Cash on Delivery (demo)' : 'Prepaid (demo)'}</span>
                <Link to={`/account/orders/${o.id}`} className={styles.orderLink}>View details</Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
