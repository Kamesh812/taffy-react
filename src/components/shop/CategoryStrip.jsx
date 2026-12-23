import { Link } from 'react-router-dom';
import Img from '../media/Img.jsx';
import { revealGroup } from '../../lib/reveal.js';
import styles from './CategoryStrip.module.css';

/** Square category tiles row shown under the grid on collection pages (6 on desktop, swipe on mobile). */
export default function CategoryStrip({ items }) {
  return (
    <section className={`container ${styles.section}`} aria-label="Shop by category">
      <ul ref={revealGroup} className={`scroller ${styles.row}`}>
        {items.map((it) => (
          <li key={it.handle} className={styles.tile}>
            <Link to={`/collections/${it.handle}`} className={styles.media} tabIndex={-1}>
              <Img src={it.image} ratio={[1, 1]} sizes="(min-width: 768px) 15vw, 38vw" maxWidth={640} />
            </Link>
            <Link to={`/collections/${it.handle}`} className={`text-button text-button--upper ${styles.label}`}>{it.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
