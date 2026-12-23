import { revealGroup } from '../../lib/reveal.js';
import styles from './FloatingCandies.module.css';

const Lollipop = () => (
  <svg viewBox="0 0 100 170" fill="none" aria-hidden>
    <path d="M50 92v74" stroke="#151515" strokeWidth="5" strokeLinecap="round" />
    <g className={styles.spin}>
      <circle cx="50" cy="50" r="46" fill="#ff8ac9" />
      <path d="M50 50c0-7 11-7 11 2 0 12-22 13-22-3 0-20 34-21 34 3 0 27-46 28-46-3 0-33 58-34 58 3" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </g>
  </svg>
);

const Candy = ({ fill, stripe }) => (
  <svg viewBox="0 0 150 80" aria-hidden>
    <path d="M44 40 8 14q-6 26 0 52zM106 40l36-26q6 26 0 52z" fill={stripe} />
    <circle cx="75" cy="40" r="35" fill={fill} />
    <path d="M57 13q14 27 0 54M75 5.500q14 34.500 0 69M93 13q14 27 0 54" fill="none" stroke={stripe} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** Sweets drifting in the open space around the community text (tablet/desktop). Decoration only. */
export default function FloatingCandies() {
  return (
    <div ref={revealGroup} className={styles.field} aria-hidden>
      <span className={`${styles.sweet} ${styles.a}`}><Lollipop /></span>
      <span className={`${styles.sweet} ${styles.b}`}><Candy fill="#ffd1e8" stripe="#ff8ac9" /></span>
      <span className={`${styles.sweet} ${styles.c}`}><Candy fill="#151515" stripe="#ff8ac9" /></span>
      <span className={`${styles.sweet} ${styles.d}`}><Candy fill="#ff8ac9" stripe="#ffd1e8" /></span>
      <span className={`${styles.sweet} ${styles.e}`}><Lollipop /></span>
      <span className={`${styles.sweet} ${styles.f}`}><Candy fill="#ffd1e8" stripe="#151515" /></span>
    </div>
  );
}
