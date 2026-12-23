import { BadgeCheck, Star } from 'lucide-react';
import { reviewsFor, ratingBreakdown } from '../../data/testimonials/product-reviews.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './ProductReviews.module.css';

function Stars({ n, size = 15 }) {
  return (
    <span className={styles.stars} role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={size} strokeWidth={1.25} fill={i < n ? 'currentColor' : 'none'} aria-hidden />
      ))}
    </span>
  );
}

/** Customer Reviews block on the product page: summary, rating bars and sample review cards. */
export default function ProductReviews({ product }) {
  const list = reviewsFor(product);
  const bars = ratingBreakdown(product);
  return (
    <section id="reviews" className={styles.section} aria-labelledby="reviews-title">
      <h2 id="reviews-title" className={styles.heading}>Customer Reviews</h2>
      <div ref={reveal} className={styles.summary}>
        <div className={styles.score}>
          <Stars n={Math.round(product.rating)} size={17} />
          <p className={styles.based}>Based on {product.reviewCount} reviews</p>
          <p className={styles.average}><strong>{product.rating.toFixed(1)}</strong> out of 5</p>
        </div>
        <ul className={styles.bars} aria-label="Rating breakdown">
          {bars.map((b) => (
            <li key={b.stars} className={styles.barRow}>
              <span className={styles.barLabel}>{b.stars} star{b.stars > 1 ? 's' : ''}</span>
              <span className={styles.barTrack} aria-hidden>
                <span className={styles.barFill} style={{ width: `${b.percent}%` }} />
              </span>
              <span className={styles.barCount}>{b.count}</span>
            </li>
          ))}
        </ul>
      </div>

      <ul ref={revealGroup} className={styles.cards}>
        {list.map((r) => (
          <li key={r.id} className={styles.card}>
            <div className={styles.cardTop}>
              <Stars n={r.rating} />
              <time className={styles.date}>{r.date}</time>
            </div>
            <p className={styles.cardTitle}>{r.title}</p>
            <p className={styles.cardBody}>{r.body}</p>
            <p className={styles.meta}>
              <span className={styles.name}>{r.name}</span>
              {r.verified && (
                <span className={styles.verified}>
                  <BadgeCheck size={14} strokeWidth={1.75} aria-hidden /> Verified buyer
                </span>
              )}
              <span className={styles.size}>Size: {r.size}</span>
            </p>
          </li>
        ))}
      </ul>
      <p className={styles.note}>Sample reviews shown for demonstration — not real customer feedback.</p>
    </section>
  );
}
