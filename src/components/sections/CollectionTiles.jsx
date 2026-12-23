import { Link } from 'react-router-dom';
import SectionHeader from '../ui/SectionHeader.jsx';
import Img from '../media/Img.jsx';
import { revealGroup } from '../../lib/reveal.js';
import styles from './CollectionTiles.module.css';

/**
 * Grid of collection tiles with an uppercase text-button label underneath.
 * variant: 'six' (girls: 6 square), 'four' (boys: 4 square), 'portrait' (4:5), 'portraitSwipe' (4:5, swipe row on mobile)
 */
const RATIO = { six: [1, 1], four: [1, 1], portrait: [4, 5], portraitSwipe: [4, 5] };
const SIZES = {
  six: '(min-width: 768px) 14vw, 46vw',
  four: '(min-width: 768px) 22vw, 46vw',
  portrait: '(min-width: 768px) 22vw, 46vw',
  portraitSwipe: '(min-width: 768px) 22vw, 42vw',
};

export default function CollectionTiles({ heading, subheading, tiles, variant = 'four', afterPanel = false }) {
  return (
    <section className={afterPanel ? styles.afterPanel : 'section'}>
      <SectionHeader heading={heading} subheading={subheading} />
      <ul ref={revealGroup} className={`${styles.grid} ${styles[variant]}`}>
        {tiles.map((t) => (
          <li key={t.label} className={styles.tile}>
            <Link to={t.href} className={styles.media} tabIndex={-1}>
              <Img src={t.image} ratio={RATIO[variant]} sizes={SIZES[variant]} maxWidth={1080} />
            </Link>
            <Link to={t.href} className={`text-button text-button--upper ${styles.label}`}>{t.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
