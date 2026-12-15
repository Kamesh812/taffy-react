import styles from './ScrollingText.module.css';

// "Too cool for school" repeated in an endless left-moving line (28px / 600), 105px tall band.
export default function ScrollingText({ text }) {
  const group = (hidden) => (
    <div className={styles.group} aria-hidden={hidden || undefined}>
      {Array.from({ length: 8 }, (_, i) => <span key={i}>{text}</span>)}
    </div>
  );
  return (
    <section className={styles.band} aria-label={text}>
      <div className={styles.track}>
        {group(false)}
        {group(true)}
      </div>
    </section>
  );
}
