import { Link } from 'react-router-dom';
import { fullBanner } from '../../data/media/images.js';
import Img from '../media/Img.jsx';
import { fullBannerText } from '../../data/content/home.js';
import styles from './FullBanner.module.css';

// Full-width banner: 650px tall on tablet/desktop, 3:4 (500px) crop on mobile. Words recreated as HTML.
export default function FullBanner() {
  return (
    <section className={styles.section}>
      <Link to={fullBannerText.href} className={styles.banner} aria-label={fullBannerText.lines.join(' ')}>
        <Img src={fullBanner.desktop} ratio={[2400, 1095]} sizes="100vw" maxWidth={2400} className={`${styles.img} ${styles.desktop}`} />
        <Img src={fullBanner.mobile} ratio={[3, 4]} sizes="100vw" maxWidth={1080} className={`${styles.img} ${styles.mobile}`} />
        <span className={styles.text} aria-hidden>
          <span className={styles.big}>{fullBannerText.lines[0]}</span>
          <span className={styles.script}>{fullBannerText.lines[1]}</span>
        </span>
      </Link>
    </section>
  );
}
