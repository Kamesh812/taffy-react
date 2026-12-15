import { useEffect, useRef, useState } from 'react';
import { hero } from '../../data/media/images.js';
import { heroVideo } from '../../data/media/media.js';
import { heroText } from '../../data/content/home.js';
import styles from './Hero.module.css';

const MOBILE = '(max-width: 767px)';
const REDUCED = '(prefers-reduced-motion: reduce)';

/**
 * Full-bleed background video: muted, looping, inline, never with sound. 100vh on desktop/tablet,
 * 450px on mobile (centre-cropped). A lighter file is used on mobile. The poster shows while loading;
 * with "reduce motion" the video stays paused on its poster. If the remote video fails, the local
 * file at public/videos/hero/hero.mp4 is used, and the grey background shows behind everything.
 * The slogan is real text (the reference has it inside its video).
 */
export default function Hero() {
  const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches;
  const [mobile, setMobile] = useState(() => mq(MOBILE));
  const [reduced] = useState(() => mq(REDUCED));
  const [remoteFailed, setRemoteFailed] = useState(false);
  const video = useRef(null);

  useEffect(() => {
    const m = window.matchMedia(MOBILE);
    const on = () => setMobile(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);

  // Pause when the hero is off-screen to save battery and bandwidth
  useEffect(() => {
    const el = video.current;
    if (!el || reduced) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, mobile, remoteFailed]);

  const src = remoteFailed ? hero.video : mobile ? heroVideo.mobile : heroVideo.desktop;
  const poster = remoteFailed ? (mobile ? hero.mobilePoster : hero.poster) : heroVideo.poster(mobile ? 900 : 1920);

  return (
    <section className={styles.hero} aria-label="Featured">
      <video
        ref={video}
        key={src}
        className={styles.video}
        src={src}
        poster={poster}
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload={reduced ? 'none' : 'metadata'}
        aria-hidden
        onError={() => !remoteFailed && setRemoteFailed(true)}
      />
      <div className={styles.scrim} aria-hidden />
      <h1 className={styles.title}>
        {heroText.map((line) => <span key={line}>{line}</span>)}
      </h1>
    </section>
  );
}
