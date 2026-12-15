import { Link } from 'react-router-dom';
import { Star, Snowflake } from 'lucide-react';
import { announcement } from '../../data/content/home.js';
import styles from './AnnouncementBar.module.css';

// 45px black marquee, 20s linear, moving left (reference: "marquee-left 20s linear infinite")
export default function AnnouncementBar() {
  const items = Array.from({ length: 8 }, (_, i) => i);
  const group = (hidden) => (
    <div className={styles.group} aria-hidden={hidden || undefined}>
      {items.map((i) => (
        <Link key={i} to={announcement.href} className={styles.item} tabIndex={hidden ? -1 : undefined}>
          {i % 2 ? <Snowflake size={13} strokeWidth={1.5} aria-hidden /> : <Star size={13} strokeWidth={1.5} aria-hidden />}
          <span>{announcement.text}</span>
        </Link>
      ))}
    </div>
  );
  return (
    <div className={styles.bar} role="region" aria-label="Announcement">
      <div className={styles.track}>
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
