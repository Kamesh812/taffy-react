import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import brand from '../../config/brand.js';
import { reviews, isSampleData } from '../../data/testimonials/reviews.js';
import { reviewsHeading } from '../../data/content/home.js';
import { productByHandle } from '../../data/products/products.js';
import Img from '../media/Img.jsx';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Reviews.module.css';

function Stars({ n = 5, size = 16 }) {
  return (
    <span className={styles.stars} aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={size} strokeWidth={1.25} fill={i < n ? 'currentColor' : 'none'} aria-hidden />
      ))}
    </span>
  );
}

// Review carousel (the reference uses a third-party reviews widget; rebuilt natively with sample data).
export default function Reviews() {
  const track = useRef(null);
  useEffect(() => revealGroup(track.current), []);
  const page = (dir) => track.current?.scrollBy({ left: dir * track.current.clientWidth, behavior: 'smooth' });

  return (
    <section className={styles.section}>
      <h2 ref={reveal} className={styles.heading}>{reviewsHeading}</h2>
      <div ref={reveal} className={styles.summary}>
        <Stars n={5} size={18} />
        <span>
          from {brand.stats.reviewCount} reviews <BadgeCheck size={16} strokeWidth={1.5} className={styles.check} aria-hidden />
        </span>
      </div>

      <div className={styles.viewport}>
        <ul ref={track} className={`scroller ${styles.track}`}>
          {reviews.map((r) => {
            const p = productByHandle[r.product];
            return (
              <li key={r.name + r.date} className={styles.card}>
                <Stars n={r.rating} />
                <p className={styles.title}>{r.title}</p>
                <p className={styles.body}>{r.body}</p>
                <p className={styles.name}>{r.name}</p>
                {p && (
                  <Link to={`/products/${p.handle}`} className={styles.thumb} aria-label={p.title}>
                    <Img src={p.images[0]} alt={p.title} sizes="40px" maxWidth={320} />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        <div className={styles.nav}>
          <button onClick={() => page(-1)} aria-label="Previous reviews"><ChevronLeft size={18} strokeWidth={1.5} /></button>
          <button onClick={() => page(1)} aria-label="Next reviews"><ChevronRight size={18} strokeWidth={1.5} /></button>
        </div>
        {isSampleData && <p className={styles.note}>Sample reviews shown for demonstration.</p>}
      </div>
    </section>
  );
}
