// Homepage layout check at 1440 / 1024 / 768 / 375.
// usage: node tests/home-layout.mjs [baseURL]   (default http://localhost:4173, i.e. `npm run preview`)
// Reports: header height, section order + heights, card/tile sizes, horizontal overflow, broken images, console errors.
// Saves full-page screenshots to tests/screenshots/.
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import { applyMediaMode, expectedError, MODE } from './media-mode.mjs';

const BASE = process.argv[2] || 'http://localhost:4173';
const WIDTHS = [[1440, 900], [1024, 768], [768, 1024], [375, 812]];
const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => fs.existsSync(p));
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
fs.mkdirSync('tests/screenshots', { recursive: true });
let failures = 0;

for (const [w, h] of WIDTHS) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const errors = [];
  const bad = [];
  page.on('console', (m) => m.type() === 'error' && !expectedError(m.text()) && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()}`));
  await applyMediaMode(page);
  await page.goto(BASE, { waitUntil: 'networkidle' });
  // load lazy images
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } window.scrollTo(0, 0); });
  await page.waitForLoadState('networkidle');

  const m = await page.evaluate(() => {
    const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y + scrollY), Math.round(b.width), Math.round(b.height)]; };
    const main = document.querySelector('main');
    const sections = [...main.children].map((s) => ({ h2: s.querySelector('h1,h2')?.innerText.replace(/\s+/g, ' ').slice(0, 30) || s.className.split('_')[1] || s.tagName, rect: r(s) }));
    const card = document.querySelector('article');
    const brokenImgs = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getClientRects().length).map((i) => i.src);
    const remoteImgs = [...document.images].filter((i) => /pexels|unsplash/.test(i.currentSrc || i.src)).length;
    const missingAlt = [...document.images].filter((i) => !i.hasAttribute('alt')).length;
    const noSize = [...document.images].filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).length;
    const lazyBelowFold = [...document.images].filter((i) => i.getBoundingClientRect().top > innerHeight * 1.5 && i.loading !== 'lazy').length;
    const video = document.querySelector('video');
    const videoState = video && { src: video.currentSrc.split('/').pop(), muted: video.muted, loop: video.loop, playsInline: video.playsInline, autoplay: video.autoplay, hasPoster: !!video.poster };
    const tile = (sel) => r(document.querySelectorAll('main section')[sel]?.querySelector('li a'));
    return {
      docW: document.documentElement.scrollWidth, vw: innerWidth,
      announcement: r(document.querySelector('[aria-label="Announcement"]')),
      header: r(document.querySelector('header')),
      navVisible: !!document.querySelector('nav[aria-label="Main"]')?.offsetParent,
      h2: getComputedStyle(document.querySelector('main h2')).fontSize,
      card: r(card), cardImg: r(card?.querySelector('div')),
      cardsX: [...document.querySelectorAll('main section')[1].querySelectorAll('article')].slice(0, 5).map((a) => Math.round(a.getBoundingClientRect().x)),
      girlsTile: tile(4), boysTile: tile(5), trendTile: tile(8), wardrobeTile: tile(10),
      sections, brokenImgs, remoteImgs, missingAlt, noSize, lazyBelowFold, videoState,
      footer: r(document.querySelector('footer')),
    };
  });

  const overflow = m.docW > m.vw;
  const issues = [];
  if (overflow) issues.push(`horizontal overflow: document ${m.docW}px > viewport ${m.vw}px`);
  if (m.brokenImgs.length) issues.push(`broken images: ${m.brokenImgs.join(', ')}`);
  if (m.missingAlt) issues.push(`${m.missingAlt} images without an alt attribute`);
  if (m.noSize) issues.push(`${m.noSize} images without width/height (layout shift risk)`);
  if (m.lazyBelowFold) issues.push(`${m.lazyBelowFold} below-the-fold images not lazy-loaded`);
  if (!m.videoState?.muted || !m.videoState?.playsInline || !m.videoState?.loop || !m.videoState?.hasPoster) issues.push(`hero video attributes: ${JSON.stringify(m.videoState)}`);
  if (bad.length) issues.push(`HTTP errors: ${bad.join(', ')}`);
  if (errors.length) issues.push(`console errors: ${errors.join(' | ')}`);
  failures += issues.length;

  console.log(`\n=== ${w}×${h} (media: ${MODE}) ===`);
  console.log(`remote images rendered: ${m.remoteImgs}  video: ${JSON.stringify(m.videoState)}`);
  console.log(`header ${JSON.stringify(m.header)} desktopNav=${m.navVisible}  h2=${m.h2}  announcement h=${m.announcement[3]}`);
  console.log(`card ${JSON.stringify(m.card)} img ${JSON.stringify(m.cardImg)}  cards x=${m.cardsX}`);
  console.log(`tiles girls ${JSON.stringify(m.girlsTile)} boys ${JSON.stringify(m.boysTile)} trend ${JSON.stringify(m.trendTile)} wardrobe ${JSON.stringify(m.wardrobeTile)}`);
  m.sections.forEach((s, i) => console.log(`  ${String(i + 1).padStart(2)} ${s.h2.padEnd(30)} y=${s.rect[1]} h=${s.rect[3]}`));
  console.log(`  footer y=${m.footer[1]} h=${m.footer[3]}`);
  console.log(issues.length ? `ISSUES:\n  - ${issues.join('\n  - ')}` : 'no overflow, no broken images, no HTTP or console errors');

  await page.screenshot({ path: `tests/screenshots/home-${w}.png`, fullPage: true });
  await page.close();
}
await browser.close();
process.exit(failures ? 1 : 0);
