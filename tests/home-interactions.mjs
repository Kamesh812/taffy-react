// Homepage interaction checks. usage: node tests/home-interactions.mjs [baseURL]
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import { applyMediaMode, expectedError, MODE } from './media-mode.mjs';

const BASE = process.argv[2] || 'http://localhost:4173';
const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => fs.existsSync(p));
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const results = [];
const check = (name, ok, detail = '') => { results.push([ok, name, detail]); };

// Desktop
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !expectedError(m.text()) && errors.push(m.text()));
  await applyMediaMode(page);
  await page.goto(BASE, { waitUntil: 'networkidle' });

  // Dropdown opens on hover and lists the age groups
  const age = page.locator('nav[aria-label="Main"] li', { hasText: 'Shop By Age' }).first();
  await age.hover();
  await page.waitForTimeout(400);
  const dd = age.locator('ul');
  check('Desktop dropdown opens on hover', await dd.evaluate((el) => getComputedStyle(el).visibility === 'visible' && getComputedStyle(el).opacity === '1'));
  check('Shop By Age lists 10 age groups', (await dd.locator('a').count()) === 10);

  // Every top-level item from the reference is present, in order
  const labels = await page.locator('nav[aria-label="Main"] > ul > li > a').allInnerTexts();
  check('Main menu order matches reference', labels.join('|') === 'NEW ARRIVAL|SHOP BY OFFERS|SHOP BY AGE|GIRLS|BOYS|SHOP BY CATEGORY|SHOP BY OCCASION|TRENDS|LOGIN', labels.join(' | '));

  // Carousel next arrow pages forward
  const section = page.locator('[data-section="main-character-fits"]');
  await section.hover();
  const track = section.locator('ul.scroller');
  const before = await track.evaluate((el) => el.scrollLeft);
  await section.getByRole('button', { name: 'Next products' }).click();
  await page.waitForTimeout(700);
  const after = await track.evaluate((el) => el.scrollLeft);
  check('Carousel "next" scrolls one page (4 cards)', after > before + 1000, `scrollLeft ${before} → ${after}`);
  await section.getByRole('button', { name: 'Previous products' }).click();
  await page.waitForTimeout(700);
  check('Carousel "previous" scrolls back', (await track.evaluate((el) => el.scrollLeft)) < 5);

  // Wishlist heart toggles, updates header count and persists across reload
  await section.locator('article').first().getByRole('button').click();
  const count = await page.locator('header a[href="/wishlist"] span').innerText();
  check('Wishlist heart updates header count', count === '1', `count=${count}`);
  await page.reload({ waitUntil: 'networkidle' });
  check('Wishlist persists after reload (localStorage)', (await page.locator('header a[href="/wishlist"] span').innerText()) === '1');
  await page.locator('[data-section="main-character-fits"] article').first().getByRole('button').click();

  // Search overlay: instant results
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('searchbox').fill('bow dress');
  await page.waitForTimeout(200);
  const hits = await page.locator('[role="dialog"] li').count();
  check('Search overlay shows instant results', hits > 0, `${hits} results for "bow dress"`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  check('Search overlay closes with Escape', await page.locator('[role="dialog"]').evaluate((el) => getComputedStyle(el).visibility === 'hidden'));

  // Section order and headings
  const heads = await page.locator('main h1, main h2').allInnerTexts();
  const expected = ['Young. Wild.Well Dressed.', 'Main Character Fits.', 'Too Cool to Pay More', 'BIG STYLE. BIGGER DISCOUNTS.', 'Too Cute to Play Basic.', 'For Not Your Average Boy.', "See What's Trending!", 'Wardrobe Goal 24/7', 'Let customers speak for us'];
  const clean = heads.map((h) => h.replace(/\n/g, ''));
  check('Section headings in reference order', expected.every((h, i) => clean[i] === h), clean.join(' | '));

  check('No console errors (desktop)', errors.length === 0, errors.join(' | '));
  await page.close();
}

// Mobile
{
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  await applyMediaMode(page);
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.waitForTimeout(400);
  const drawer = page.locator('nav[aria-label="Mobile"]');
  check('Mobile drawer opens', await drawer.evaluate((el) => getComputedStyle(el).visibility === 'visible'));
  await drawer.getByRole('button', { name: 'Shop by Category' }).click();
  check('Drawer sub-menu expands (Shop by Category → 7 links)', (await drawer.locator('ul ul a').count()) === 7);
  await page.getByRole('button', { name: 'Close menu' }).click();
  await page.waitForTimeout(400);
  check('Mobile drawer closes', await drawer.evaluate((el) => getComputedStyle(el).visibility === 'hidden'));

  // Footer: About/Help start collapsed on mobile and open on tap
  const about = page.locator('footer details').first();
  check('Footer link lists start collapsed on mobile', !(await about.evaluate((el) => el.open)));
  await about.locator('summary').click();
  check('Footer list opens on tap', await about.evaluate((el) => el.open));

  // Carousel is swipeable (native horizontal scroll)
  const track = page.locator('[data-section="main-character-fits"] ul.scroller');
  await track.evaluate((el) => el.scrollBy({ left: 400, behavior: 'instant' }));
  await page.waitForTimeout(300);
  check('Mobile carousel scrolls horizontally', (await track.evaluate((el) => el.scrollLeft)) > 100);
  await page.close();
}

await browser.close();
let fail = 0;
for (const [ok, name, detail] of results) { if (!ok) fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`); }
console.log(`\n${results.length - fail}/${results.length} passed`);
process.exit(fail ? 1 : 0);
