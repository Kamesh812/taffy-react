import { IndianRupee, RotateCcw, Smile, Truck } from 'lucide-react';
import { trustBadges } from '../../data/content/home.js';
import { revealGroup } from '../../lib/reveal.js';
import styles from './TrustBadges.module.css';

const ICONS = { smile: Smile, truck: Truck, refund: IndianRupee, return: RotateCcw };

// 4 columns (2×2 on tablet, swipe row on mobile): line icon, bold title, one line of text.
export default function TrustBadges() {
  return (
    <section className={styles.section} aria-label="Why shop with us">
      <ul ref={revealGroup} className={styles.row}>
        {trustBadges.map((b) => {
          const Icon = ICONS[b.icon];
          return (
            <li key={b.title} className={styles.item}>
              <Icon className={styles.icon} size={30} strokeWidth={1.25} aria-hidden />
              <div>
                <p className={styles.title}>{b.title}</p>
                <p className={styles.text}>{b.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
