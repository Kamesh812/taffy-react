import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgePercent, RotateCcw, ShieldCheck, Trash2, Truck } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Img from '../../components/media/Img.jsx';
import QuantityInput from '../../components/ui/QuantityInput.jsx';
import ProductCarousel from '../../components/sections/ProductCarousel.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { products, productByHandle } from '../../data/products/products.js';
import { formatPrice } from '../../utils/format.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Cart.module.css';

function offerText({ count, pairs, needsOneMore, nextPairSaving }) {
  if (!count) return '';
  if (pairs > 0 && needsOneMore) {
    return `Buy 2 Get 40% Off applied on ${pairs === 1 ? '1 pair' : `${pairs} pairs`}. Add 1 more item to save up to ${formatPrice(nextPairSaving)} more.`;
  }
  if (pairs > 0) return `Buy 2 Get 40% Off applied on ${pairs === 1 ? '1 pair' : `${pairs} pairs`}. Final discount is confirmed at checkout.`;
  return `Add 1 more item to unlock 40% off (up to ${formatPrice(nextPairSaving)} off the cheaper item).`;
}

export default function Cart() {
  usePageTitle('Your cart');
  const cart = useCart();
  const { items, count, subtotal, discount, total, needsOneMore } = cart.totals;
  const [tab, setTab] = useState('girls');

  const tabProducts = useMemo(() => {
    const list = products.filter((p) => p.gender === tab).sort((a, b) => b.popularity - a.popularity);
    return list.slice(0, 8);
  }, [tab]);

  const recentProducts = cart.recent.map((h) => productByHandle[h]).filter(Boolean);

  return (
    <div className={styles.page}>
      {count === 0 ? (
        <section ref={revealGroup} className={`container ${styles.empty}`} aria-labelledby="cart-empty-title">
          <h1 id="cart-empty-title" className={styles.emptyTitle}>Your cart is empty</h1>
          <p className={styles.emptyText}>Ready to find your new favorite products?</p>
          <Button to="/" className={styles.continueBtn}>Continue shopping</Button>
        </section>
      ) : (
        <section className={`container ${styles.filled}`} aria-labelledby="cart-title">
          <div ref={reveal} className={styles.headRow}>
            <h1 id="cart-title" className={styles.title}>Your cart <span>({count} {count === 1 ? 'item' : 'items'})</span></h1>
            <button type="button" className={styles.clear} onClick={cart.clear}>Clear cart</button>
          </div>

          <div className={styles.layout}>
            <ul className={styles.lines}>
              {items.map((it) => (
                <li ref={reveal} key={`${it.handle}-${it.size}`} className={styles.line}>
                  <Link to={`/products/${it.handle}`} className={styles.thumb} tabIndex={-1}>
                    <Img src={it.product.images[0]} alt={it.product.title} sizes="(min-width: 768px) 140px, 92px" maxWidth={480} />
                  </Link>
                  <div className={styles.lineInfo}>
                    <div className={styles.lineTop}>
                      <div>
                        <span className={styles.vendor}>{it.product.vendor}</span>
                        <Link to={`/products/${it.handle}`} className={styles.lineTitle}>{it.product.title}</Link>
                        <p className={styles.meta}>Size: {it.size} · {formatPrice(it.unitPrice)} each</p>
                      </div>
                      <div className={styles.linePrices}>
                        {it.discount > 0 ? (
                          <>
                            <span className={styles.was}>{formatPrice(it.lineTotal)}</span>
                            <span className={styles.now}>{formatPrice(it.payable)}</span>
                          </>
                        ) : (
                          <span className={styles.now}>{formatPrice(it.lineTotal)}</span>
                        )}
                      </div>
                    </div>
                    <div className={styles.lineBottom}>
                      <QuantityInput
                        value={it.qty}
                        onChange={(q) => cart.setQty(it.handle, it.size, q)}
                        min={1}
                        max={10}
                        size="sm"
                        name={`${it.product.title} (${it.size})`}
                      />
                      <button
                        type="button"
                        className={styles.remove}
                        onClick={() => cart.remove(it.handle, it.size)}
                        aria-label={`Remove ${it.product.title} (${it.size}) from cart`}
                      >
                        <Trash2 size={14} strokeWidth={1.6} aria-hidden /> Remove
                      </button>
                    </div>
                    {it.discount > 0 && (
                      <p className={styles.lineSave}>
                        <BadgePercent size={14} strokeWidth={1.75} aria-hidden /> Buy 2 Get 40% Off saves {formatPrice(it.discount)} on this line
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <aside ref={reveal} className={styles.summary} aria-label="Order summary">
              <h2 className={styles.sumTitle}>Order summary</h2>
              <dl className={styles.sums}>
                <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
                {discount > 0 && (
                  <div className={styles.discountRow}><dt>Buy 2 Get 40% Off</dt><dd>− {formatPrice(discount)}</dd></div>
                )}
                <div><dt>Shipping</dt><dd>Free on prepaid orders</dd></div>
                <div className={styles.totalRow}><dt>Total</dt><dd key={total}>{formatPrice(total)}</dd></div>
              </dl>

              <p className={`${styles.offer} ${!needsOneMore && discount > 0 ? styles.offerOn : ''}`}>
                <BadgePercent size={16} strokeWidth={1.75} aria-hidden />
                <span>{offerText(cart.totals)}</span>
              </p>

              <Button to="/checkout" block>Checkout</Button>
              <p className={styles.demoNote}>Demo checkout: this storefront has no payment backend, so no payment will be taken and no order will be shipped.</p>
              <Link to="/collections/all" className={`text-button ${styles.keep}`}>Continue shopping</Link>

              <ul className={styles.perks}>
                <li><Truck size={16} strokeWidth={1.6} aria-hidden /> Free prepaid shipping. COD orders carry ₹100 shipping.</li>
                <li><RotateCcw size={16} strokeWidth={1.6} aria-hidden /> 7-day returns and size exchanges (₹100 fee applies).</li>
                <li><ShieldCheck size={16} strokeWidth={1.6} aria-hidden /> Taxes included. Prices in INR.</li>
              </ul>
            </aside>
          </div>
        </section>
      )}

      {/* Collection tabs: always shown, like the reference's empty-cart page */}
      <section className={`section ${styles.tabsSection}`} aria-labelledby="collection-tabs-title">
        <div ref={revealGroup} className={`container ${styles.tabsHead}`}>
          <h2 id="collection-tabs-title" className="h-section">Collection Tabs</h2>
          <p className={styles.tabsSub}>Add a short description for your collections</p>
          <div className={styles.tabs} role="tablist" aria-label="Shop by collection">
            <button
              type="button"
              role="tab"
              id="tab-girls"
              aria-selected={tab === 'girls'}
              aria-controls="collection-tab-panel"
              className={`${styles.tab} ${tab === 'girls' ? styles.tabOn : ''}`}
              onClick={() => setTab('girls')}
            >
              Girls
            </button>
            <span className={styles.slash} aria-hidden>/</span>
            <button
              type="button"
              role="tab"
              id="tab-boys"
              aria-selected={tab === 'boys'}
              aria-controls="collection-tab-panel"
              className={`${styles.tab} ${tab === 'boys' ? styles.tabOn : ''}`}
              onClick={() => setTab('boys')}
            >
              Boys
            </button>
          </div>
          <Link to={`/collections/${tab}`} className={`text-button ${styles.shopLink}`}>
            Shop {tab === 'girls' ? 'Girls' : 'Boys'}
          </Link>
        </div>
        <div id="collection-tab-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
          <ProductCarousel key={tab} products={tabProducts} label={`${tab === 'girls' ? 'Girls' : 'Boys'} collection`} />
        </div>
      </section>

      {recentProducts.length > 0 && (
        <section className="section" aria-labelledby="recent-title">
          <div ref={revealGroup} className={`container ${styles.tabsHead}`}>
            <h2 id="recent-title" className="h-section">Recently viewed products</h2>
          </div>
          <ProductCarousel products={recentProducts} label="Recently viewed products" />
        </section>
      )}
    </div>
  );
}
