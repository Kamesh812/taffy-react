import { Link } from 'react-router-dom';
import { panels } from '../../data/media/images.js';
import { tooCoolPanel } from '../../data/content/home.js';
import Img from '../media/Img.jsx';
import WardrobeRail from './WardrobeRail.jsx';
import { revealMedia } from '../../lib/reveal.js';
import styles from './ImagePanel.module.css';

/**
 * Reference "image with text" block: a tall 9:16 image in the left 40% column; the right column
 * holds the animated clothes rails (hidden on mobile, where the photo is full width). The artwork's words are recreated as HTML.
 */
export default function ImagePanel() {
  const t = tooCoolPanel;
  return (
    <section className={styles.section}>
      <Link ref={revealMedia} to={t.href} className={styles.media} aria-label={`${t.title.join(' ')}: ${t.kicker} ${t.end}`}>
        <Img src={panels.tooCoolForSchool} ratio={[9, 16]} sizes="(min-width: 768px) 40vw, 100vw" maxWidth={1080} />
        <span className={styles.text} aria-hidden>
          <span className={styles.title}>{t.title.map((l) => <span key={l} data-reveal-item>{l}</span>)}</span>
          <span className={styles.kicker} data-reveal-item>
            {t.kicker} <s>{t.struck}</s> <em>{t.end}</em>
          </span>
        </span>
      </Link>
      <div className={styles.empty}><WardrobeRail /></div>
    </section>
  );
}
