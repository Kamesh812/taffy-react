import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Heart, Link2, Mail, MessageCircle } from 'lucide-react';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Button from '../../components/ui/Button.jsx';
import Accordion from '../../components/ui/Accordion.jsx';
import QuantityInput from '../../components/ui/QuantityInput.jsx';
import Img from '../../components/media/Img.jsx';
import ProductCarousel from '../../components/sections/ProductCarousel.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';
import ProductReviews from '../../components/shop/ProductReviews.jsx';
import NotFound from './NotFound.jsx';
import { productByHandle, relatedProducts, inStock, MAX_QTY } from '../../data/products/products.js';
import { seasonsMustHaves } from '../../data/products/collections.js';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { formatPrice } from '../../utils/format.js';
import { offerUnitPrice, OFFER } from '../../lib/cart.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { revealGroup, revealMedia } from '../../lib/reveal.js';
import styles from './Product.module.css';

function ProductView({ handle }) {
  const product = productByHandle[handle];
  const navigate = useNavigate();
  const cart = useCart();
  const wishlist = useWishlist();
  const [size, setSize] = useState(() => (product ? (product.sizes.find((s) => s.available)?.label ?? '') : ''));
  const [qty, setQty] = useState(1);
  const [slide, setSlide] = useState(0);
  const [copied, setCopied] = useState(false);
  const trackRef = useRef(null);
  const { markViewed } = cart;

  usePageTitle(product ? product.title : 'Product not found');

  useEffect(() => {
    if (product) markViewed(product.handle);
  }, [product, markViewed]);

  if (!product) return <NotFound />;

  const available = inStock(product);
  const selected = product.sizes.find((s) => s.label === size);
  const canAdd = available && Boolean(selected?.available);
  const offerPrice = offerUnitPrice(product.price);
  const saved = wishlist.has(product.handle);
  const related = relatedProducts(product, 8);

  const { totals } = cart;
  const inBag = cart.lines.some((l) => l.handle === product.handle);
  let bagMessage = 'Your bag is empty. Add 2 items to enjoy 40% off.';
  if (inBag && totals.pairs === 0) bagMessage = 'Your bag has 1 item. Add 1 more to enjoy 40% off.';
  else if (inBag && totals.needsOneMore) bagMessage = 'Buy 2 Get 40% Off applied on your pair. Add 1 more to save more.';
  else if (inBag) bagMessage = 'Buy 2 Get 40% Off applied in your bag. Final discount confirmed at checkout.';
  else if (totals.count > 0) bagMessage = 'Add this item to your bag to pair it for 40% off.';

  const addToCart = (openDrawer) => {
    if (!canAdd) return;
    cart.add(product.handle, size, qty);
    if (openDrawer) cart.setOpen(true);
  };
  const buyNow = () => {
    if (!canAdd) return;
    cart.add(product.handle, size, qty);
    navigate('/checkout');
  };

  const goSlide = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const next = Math.max(0, Math.min(product.images.length - 1, slide + dir));
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
    setSlide(next);
  };
  const onSlideScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setSlide(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `${product.title} – ${shareUrl}`;
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={`container ${styles.crumbs}`}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: product.title }]} />
      </div>

      <section className={`container ${styles.top}`} aria-label="Product details">
        {/* Desktop 2×2 gallery */}
        <div ref={revealGroup} className={styles.galleryGrid}>
          {product.images.map((src, i) => (
            <figure key={`${src}-${i}`} className={styles.galleryCell}>
              <Img
                src={src}
                alt={i === 0 ? product.title : `${product.title} – view ${i + 1}`}
                ratio={[2, 3]}
                sizes="(min-width: 1068px) 28vw, 46vw"
                maxWidth={1080}
                priority={i < 2}
                className={styles.galleryImg}
              />
            </figure>
          ))}
        </div>

        {/* Mobile / tablet swipe slider */}
        <div ref={revealMedia} className={styles.sliderWrap}>
          <ul ref={trackRef} className={`scroller ${styles.slider}`} onScroll={onSlideScroll} aria-label="Product images">
            {product.images.map((src, i) => (
              <li key={`${src}-m-${i}`} className={styles.slide}>
                <Img
                  src={src}
                  alt={`${product.title} – image ${i + 1} of ${product.images.length}`}
                  ratio={[2, 3]}
                  sizes="100vw"
                  maxWidth={1080}
                  priority={i === 0}
                  className={styles.galleryImg}
                />
              </li>
            ))}
          </ul>
          <span className={styles.counter} aria-live="polite">{slide + 1} / {product.images.length}</span>
          <button type="button" className={`${styles.slideArrow} ${styles.slidePrev}`} onClick={() => goSlide(-1)} disabled={slide === 0} aria-label="Previous image">
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          <button type="button" className={`${styles.slideArrow} ${styles.slideNext}`} onClick={() => goSlide(1)} disabled={slide === product.images.length - 1} aria-label="Next image">
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div ref={revealGroup} className={styles.info}>
          <p className={styles.vendor}>{product.vendor}</p>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.price}>
            {product.priceFrom && <span className={styles.from}>From </span>}
            {formatPrice(product.price)}
          </p>
          <p className={styles.tax}>Tax included. Shipping calculated at checkout.</p>

          <div className={styles.promo}>
            <div className={styles.promoHead}>
              <p className={styles.promoKicker}>Better together</p>
              <p className={styles.promoTitle}>
                <span>Buy 2</span>
                <span className={styles.promoGet}>Get</span>
                <span className={styles.promoPct}>40%<sup>Off</sup></span>
              </p>
            </div>
            <p className={styles.promoLead}>Two favourites. One sweet deal.</p>
            <p className={styles.promoCaption}>This item when you buy 2 — after 40% off</p>
            <div className={styles.promoBox}>
              <p className={styles.promoPrices}>
                <span className={styles.promoDeal}>{formatPrice(offerPrice)}</span>
                <s>{formatPrice(product.price)}</s>
              </p>
              <p className={styles.promoMsg}>{bagMessage}</p>
            </div>
            <p className={styles.promoFine}>Buy 2 items to enjoy 40% off. Final discount confirmed at checkout.</p>
          </div>

          <div className={styles.sizeBlock}>
            <p id="size-label" className={styles.sizeLabel}>
              Size (Age Group): <span>{size || 'Select a size'}</span>
            </p>
            <div className={styles.sizes} role="radiogroup" aria-labelledby="size-label">
              {product.sizes.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  role="radio"
                  aria-checked={size === s.label}
                  aria-label={`${s.label}${s.available ? '' : ' (sold out)'}`}
                  disabled={!s.available}
                  className={`${styles.sizeBox} ${size === s.label ? styles.sizeSelected : ''}`}
                  onClick={() => setSize(s.label)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className={styles.gender}>Gender: <span>{product.gender === 'boys' ? 'Boys' : 'Girls'}</span></p>
          </div>

          <div className={styles.buyRow}>
            <QuantityInput value={qty} onChange={(v) => setQty(Math.max(1, Math.min(MAX_QTY, v)))} min={1} max={MAX_QTY} name={product.title} disabled={!canAdd} />
            <Button className={styles.addBtn} onClick={() => addToCart(true)} disabled={!canAdd}>
              {available ? 'Add to cart' : 'Sold out'}
            </Button>
          </div>
          <Button variant="outline" block className={styles.buyNow} onClick={buyNow} disabled={!canAdd}>Buy it now</Button>
          <p className={styles.availabilityNote} role="status">
            {!available ? 'This style is currently sold out.' : !selected?.available ? 'Please choose an available size.' : `In stock — ${size} ships in 5–7 working days.`}
          </p>

          <div className={styles.wishRow}>
            <button
              type="button"
              className={`${styles.wishBtn} ${saved ? styles.wishOn : ''}`}
              onClick={() => wishlist.toggle(product.handle)}
              aria-pressed={saved}
            >
              <Heart size={17} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} aria-hidden />
              {saved ? 'Saved to wishlist' : 'Add to wishlist'}
            </button>
          </div>

          <ul className={styles.helperLinks}>
            <li><a href="#material">Materials</a></li>
            <li><Link to="/pages/shipping-policy">Shipping &amp; Returns</Link></li>
            <li><Link to="/pages/size-guide">Size guide</Link></li>
          </ul>

          <h2 className="visually-hidden">Product information</h2>
          <div className={styles.accordions}>
            <Accordion id="product-details" title="Product Details" defaultOpen>
              <p>{product.description}</p>
            </Accordion>
            <Accordion id="material" title="Material" defaultOpen>
              <p>{product.material}</p>
            </Accordion>
            <Accordion id="care-instruction" title="Care Instruction" defaultOpen>
              <ul>
                {product.care.map((c) => <li key={c}>{c}.</li>)}
              </ul>
            </Accordion>
            <Accordion id="pack-contains" title="Pack Contains" defaultOpen>
              <p>{product.packContains}</p>
            </Accordion>
            <Accordion id="style-id" title="Style ID" defaultOpen>
              <p>{product.styleId}</p>
            </Accordion>
          </div>

          <div className={styles.share}>
            <span className={styles.shareLabel}>Share:</span>
            <a
              className={styles.shareBtn}
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Facebook"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z" />
              </svg>
            </a>
            <a
              className={styles.shareBtn}
              href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on WhatsApp"
            >
              <MessageCircle size={16} strokeWidth={1.7} aria-hidden />
            </a>
            <a
              className={styles.shareBtn}
              href={`mailto:?subject=${encodeURIComponent(product.title)}&body=${encodeURIComponent(shareText)}`}
              aria-label="Share by email"
            >
              <Mail size={16} strokeWidth={1.7} aria-hidden />
            </a>
            <button type="button" className={styles.shareBtn} onClick={copyLink} aria-label="Copy product link">
              <Link2 size={16} strokeWidth={1.7} aria-hidden />
            </button>
            <span className={styles.copied} role="status">{copied ? 'Link copied' : ''}</span>
          </div>
        </div>
      </section>

      <ProductReviews product={product} />

      <section className="section">
        <SectionHeader heading="YOU MAY ALSO LIKE" subheading="Complete your style with these products" />
        <ProductCarousel products={related} label="You may also like" />
      </section>

      <section className="section">
        <SectionHeader heading="Seasons Must Haves" subheading="Check out our latest collection" />
        <ul ref={revealGroup} className={`container ${styles.seasons}`}>
          {seasonsMustHaves.map((t) => (
            <li key={t.handle} className={styles.seasonTile}>
              <Link to={`/collections/${t.handle}`} className={styles.seasonMedia} tabIndex={-1}>
                <Img src={t.image} alt="" ratio={[4, 5]} sizes="(min-width: 768px) 31vw, 46vw" maxWidth={1080} />
              </Link>
              <Link to={`/collections/${t.handle}`} className={`text-button text-button--upper ${styles.seasonLabel}`}>{t.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Sticky mobile add-to-cart bar */}
      <div className={styles.stickyBar}>
        <Img src={product.images[0]} alt="" ratio={[1, 1]} sizes="44px" maxWidth={320} priority className={styles.stickyThumb} />
        <div className={styles.stickyInfo}>
          <p className={styles.stickyTitle}>{product.title}</p>
          <p className={styles.stickyPrice}>{formatPrice(product.price)}</p>
        </div>
        <Button size="sm" onClick={() => addToCart(true)} disabled={!canAdd} className={styles.stickyBtn}>Add to cart</Button>
      </div>
      <span className="visually-hidden" role="status">{saved ? 'Saved to wishlist' : ''}{copied ? 'Product link copied' : ''}{OFFER.name} applies automatically in the cart.</span>
    </div>
  );
}

export default function Product() {
  const { handle } = useParams();
  return <ProductView key={handle} handle={handle} />;
}
