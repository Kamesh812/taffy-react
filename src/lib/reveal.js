/**
 * Scroll-reveal helpers, used as React ref callbacks: <div ref={reveal}>.
 *
 * An element waits invisibly (opacity only, so its space is always reserved and nothing shifts), then
 * animates once when it scrolls into view. Animations use the Web Animations API with the individual
 * `translate` / `scale` properties, so they never overwrite an element's own CSS transform and leave
 * no styles behind when they finish. One IntersectionObserver is shared by the whole site, and React
 * runs the returned cleanup when the element unmounts. With "reduce motion" nothing is hidden or moved.
 *
 *   reveal       one element rises and fades in (elements arriving together are staggered)
 *   revealGroup  the direct children come in one after another
 *   revealMedia  a photo block fades in while its image settles; [data-reveal-item] words follow
 */
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const STEP = 80; // ms between neighbours
const MAX_STEPS = 6;

const kinds = new WeakMap();
let observer;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const enter = (el, from, delay, duration = 700) => el.animate(
  [{ opacity: 0, ...from, offset: 0 }], // no end frame: it settles at the element's own opacity and position
  { duration, delay, easing: EASE, fill: 'backwards' },
);

const RISE = { translate: '0 26px', scale: '1' };
// Inside a horizontal scroller a downward offset would make the row scroll vertically, so grow instead.
const GROW = { translate: '0 0', scale: '0.93' };

const play = {
  single: (el, delay) => enter(el, RISE, delay),
  group: (el, delay) => {
    const from = getComputedStyle(el).overflowX === 'visible' ? RISE : GROW;
    [...el.children].forEach((child, i) => enter(child, from, delay + Math.min(i, MAX_STEPS) * STEP));
  },
  media: (el, delay) => {
    el.animate([{ opacity: 0, offset: 0 }], { duration: 600, delay, easing: 'ease-out', fill: 'backwards' });
    el.querySelectorAll('img').forEach((img) => {
      img.animate([{ scale: '1.08' }, { scale: '1' }], { duration: 1400, delay, easing: EASE, fill: 'backwards' });
    });
    el.querySelectorAll('[data-reveal-item]').forEach((item, i) => enter(item, RISE, delay + 250 + i * 110));
  },
};

function show(el, delay) {
  observer.unobserve(el);
  delete el.dataset.reveal;
  if (!reduced()) play[kinds.get(el)](el, delay);
}

function observe(el, kind) {
  if (!el || !('IntersectionObserver' in window) || !el.animate || reduced()) return undefined;
  observer ??= new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => show(e.target, Math.min(i, MAX_STEPS) * STEP));
  }, { rootMargin: '0px 0px -8% 0px' });
  kinds.set(el, kind);
  el.dataset.reveal = 'wait'; // hidden by [data-reveal='wait'] in styles/global.css
  observer.observe(el);
  return () => {
    observer.unobserve(el);
    delete el.dataset.reveal;
  };
}

export const reveal = (el) => observe(el, 'single');
export const revealGroup = (el) => observe(el, 'group');
export const revealMedia = (el) => observe(el, 'media');
