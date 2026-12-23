import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../ui/ProductCard.jsx';
import { revealGroup } from '../../lib/reveal.js';
import styles from './ProductCarousel.module.css';

/**
 * 4 cards per view ≥1068px, 2 below; next card peeks at the right edge.
 * Native horizontal scrolling (touch/trackpad swipe) with snap; 48px arrows appear on hover (desktop/tablet).
 */
export default function ProductCarousel({ products, label }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const stopReveal = revealGroup(el);
    return () => { stopReveal?.(); el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [update]);

  const page = (dir) => {
    const el = track.current;
    const card = el.firstElementChild;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const perView = Math.max(1, Math.round((el.clientWidth - parseFloat(getComputedStyle(el).paddingLeft) * 2 + gap) / step));
    el.scrollBy({ left: dir * step * perView, behavior: 'smooth' });
  };

  return (
    <div className={styles.wrap}>
      <ul ref={track} className={`scroller ${styles.track}`} aria-label={label}>
        {products.map((p) => (
          <li key={p.handle} className={styles.slide}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
      <button className={`${styles.arrow} ${styles.prev}`} onClick={() => page(-1)} disabled={edges.start} aria-label="Previous products">
        <ChevronLeft size={20} strokeWidth={1.5} />
      </button>
      <button className={`${styles.arrow} ${styles.next}`} onClick={() => page(1)} disabled={edges.end} aria-label="Next products">
        <ChevronRight size={20} strokeWidth={1.5} />
      </button>
    </div>
  );
}
