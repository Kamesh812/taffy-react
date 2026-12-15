import { useState } from 'react';
import { remoteFor } from '../../data/media/media.js';

const WIDTHS = [320, 480, 640, 800, 1080, 1440, 1920, 2400];

/**
 * Responsive image for a slot.
 * - Uses the licensed CDN photo for `src` (a local path) when src/data/media/media.js has one, with a srcset of
 *   exact crops at the slot's aspect ratio; otherwise the local file.
 * - Falls back to the local file if the remote one fails, so a slot is never empty.
 * - width/height reserve space (no layout shift); lazy by default, `priority` for above-the-fold images.
 *
 * Props: src (local path), alt, ratio ([w, h] of the slot), sizes, priority, className, style
 */
export default function Img({ src, alt = '', ratio = [2, 3], sizes = '100vw', priority = false, maxWidth = 1600, className, style, ...rest }) {
  const remote = remoteFor(src);
  const [failed, setFailed] = useState(false);
  const [rw, rh] = ratio;

  const common = {
    alt: alt || (remote && remote.alt) || '',
    width: rw * 100,
    height: rh * 100,
    loading: priority ? 'eager' : 'lazy',
    decoding: 'async',
    fetchPriority: priority ? 'high' : undefined,
    className,
    ...rest,
  };

  if (!remote || failed) return <img src={src} style={style} {...common} />;

  const zoomStyle = remote.zoom ? { transform: `scale(${remote.zoom})`, transformOrigin: remote.focus || '50% 40%' } : null;
  const widths = WIDTHS.filter((w) => w <= maxWidth);
  const h = (w) => Math.round((w * rh) / rw);
  return (
    <img
      src={remote.url(widths[Math.min(3, widths.length - 1)], h(widths[Math.min(3, widths.length - 1)]))}
      srcSet={widths.map((w) => `${remote.url(w, h(w))} ${w}w`).join(', ')}
      sizes={sizes}
      onError={() => setFailed(true)}
      style={zoomStyle ? { ...style, ...zoomStyle } : style}
      {...common}
    />
  );
}
