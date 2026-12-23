import { panels } from '../../data/media/images.js';
import { community } from '../../data/content/home.js';
import Img from '../media/Img.jsx';
import FloatingCandies from './FloatingCandies.jsx';
import { revealGroup, revealMedia } from '../../lib/reveal.js';
import styles from './Community.module.css';

/**
 * Reference "TAFFYLAND 🍭" block, renamed via brand.community.name: a tall 9:16 image on the left
 * (60% wide; its artwork words recreated as HTML) and centred text on the right. Stacked on mobile.
 */
export default function Community() {
  return (
    <section className={styles.section}>
      <a ref={revealMedia} href={community.href} className={styles.media} aria-label={`${community.panel.kicker}: ${community.panel.name}`}>
        <Img src={panels.community} ratio={[9, 16]} sizes="(min-width: 768px) 60vw, 100vw" maxWidth={1440} />
        <span className={styles.art} aria-hidden>
          <span className={styles.kicker} data-reveal-item>{community.panel.kicker}</span>
          <span className={styles.name} data-reveal-item style={{ '--name-chars': community.panel.name.length }}>{community.panel.name}</span>
          <span className={styles.artText} data-reveal-item>{community.panel.text}</span>
        </span>
      </a>
      <div className={styles.side}>
        <div className={styles.candies}><FloatingCandies /></div>
        <div ref={revealGroup} className={styles.copy}>
          <h2 className={styles.heading}>{community.heading}</h2>
          <p>{community.body[0]}</p>
          <p>{community.body[1]}</p>
        </div>
      </div>
    </section>
  );
}
