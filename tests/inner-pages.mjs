// Inner pages checks: responsive route crawl (375 / 430 / 768 / 1024 / 1440) + working shopping interactions.
// usage: node tests/inner-pages.mjs [baseURL]   (default http://localhost:4173, i.e. `npm run preview`)
import { applyMediaMode, expectedError, MODE } from './media-mode.mjs';
import { launchBrowser } from './launch.mjs';

const BASE = process.argv[2] || 'http://localhost:4173';
const browser = await launchBrowser();
const results = [];
const check = (name, ok, detail = '') => { results.push([Boolean(ok), name, detail]); };

const waitVisible = async (locator, timeout = 6000) => {
  try { await locator.first().waitFor({ state: 'visible', timeout }); return true; } catch { return false; }
};
const waitGone = async (locator, timeout = 6000) => {
  try { await locator.first().waitFor({ state: 'detached', timeout }); return true; } catch { return false; }
};
const textOf = async (locator) => (await locator.first().innerText()).replace(/\s+/g, ' ').trim();

// ── 0. Discover a product handle from the storefront ─────────────────────────
let handle = '';
let sampleTitle = '';
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/collections/all`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('main ul[aria-label] article a', { timeout: 15000 });
  const href = await page.locator('main ul[aria-label] article a').first().getAttribute('href');
  handle = href.split('/').pop();
  sampleTitle = await textOf(page.locator('main ul[aria-label] article').first().locator('a').nth(1));
  await page.close();
}

// ── 1. Route crawl across viewports ─────────────────────────────────────────
const ALL_ROUTES = [
  '/collections', '/collections/all', '/collections/girls', '/collections/boys', '/collections/dresses',
  '/collections/sets-suits', '/collections/nightwear', '/collections/boys-shirts', '/collections/age-2-3',
  '/collections/trends', '/collections/birthday', '/collections/offers', '/collections/cord-sets',
  `/products/${handle}`, '/products/not-a-real-product',
  '/cart', '/search', '/search?q=dress', '/search?q=zzzzqqq', '/wishlist',
  '/account/login', '/account/register', '/account/forgot', '/account', '/account/orders', '/account/addresses',
  '/checkout',
  '/pages/about-us', '/pages/contact', '/pages/faq', '/pages/frequently-asked-questions', '/pages/shipping-policy',
  '/pages/return-and-exchange-policy', '/pages/privacy-policy', '/pages/terms-and-conditions',
  '/pages/terms-and-conditions-page', '/pages/size-guide', '/pages/sitemap', '/pages/blogs', '/pages/return',
  '/definitely-not-a-page',
];
const QUICK_ROUTES = ['/', '/collections/all', `/products/${handle}`, '/cart', '/checkout', '/search?q=dress', '/account/login', '/wishlist', '/pages/contact', '/pages/faq'];
const VIEWPORTS = [
  { w: 375, h: 812, routes: ALL_ROUTES },
  { w: 1440, h: 900, routes: ALL_ROUTES },
  { w: 430, h: 932, routes: QUICK_ROUTES },
  { w: 768, h: 1024, routes: QUICK_ROUTES },
  { w: 1024, h: 768, routes: QUICK_ROUTES },
];
const gridCols = {};

for (const { w, h, routes } of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const issues = [];
  for (const route of routes) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && !expectedError(m.text()) && errors.push(m.text().slice(0, 160)));
    page.on('response', (r) => r.status() >= 400 && issues.push(`${w} ${route}: HTTP ${r.status()} ${r.url().slice(0, 80)}`));
    await applyMediaMode(page);
    let navError = '';
    try {
      await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForSelector('main h1', { timeout: 15000 });
      await page.waitForLoadState('networkidle', { timeout: 12000 }).catch(() => {});
      await page.evaluate(async () => {
        const step = Math.max(400, Math.floor(innerHeight * 0.8));
        for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 45)); }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(600);
    } catch (e) { navError = e.message.split('\n')[0]; }
    const info = await page.evaluate(() => ({
      docW: document.documentElement.scrollWidth, vw: innerWidth,
      h1: [...document.querySelectorAll('main h1')].map((e) => e.innerText.trim()).filter(Boolean),
      textLen: (document.querySelector('main')?.innerText || '').trim().length,
      broken: [...document.images].filter((i) => i.complete && i.getBoundingClientRect().width > 0 && i.getClientRects().length && i.naturalWidth === 0).map((i) => i.src.slice(0, 90)),
      noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      cols: new Set([...document.querySelectorAll('main ul[aria-label="All products"] article')].slice(0, 4).map((a) => Math.round(a.getBoundingClientRect().x))).size,
    }));
    if (route === '/collections/all') gridCols[w] = info.cols;
    if (navError) issues.push(`${w} ${route}: ${navError}`);
    if (info.docW > info.vw + 1) issues.push(`${w} ${route}: horizontal overflow ${info.docW} > ${info.vw}`);
    if (info.broken.length) issues.push(`${w} ${route}: broken images ${info.broken.join(', ')}`);
    if (info.noAlt) issues.push(`${w} ${route}: ${info.noAlt} images without alt`);
    if (errors.length) issues.push(`${w} ${route}: console ${errors.slice(0, 2).join(' | ')}`);
    if (!info.h1.length) issues.push(`${w} ${route}: no <h1> in main`);
    if (info.textLen < 20) issues.push(`${w} ${route}: main looks empty`);
    await page.close();
  }
  await ctx.close();
  check(`${w}px: ${routes.length} routes render with no overflow, broken images or console errors`, issues.length === 0, issues.slice(0, 6).join(' || '));
}
check('Product grid columns: 2 @375/430, 3 @768/1024, 4 @1440', gridCols[375] === 2 && gridCols[430] === 2 && gridCols[768] === 3 && gridCols[1024] === 3 && gridCols[1440] === 4, JSON.stringify(gridCols));

// ── 2. Desktop interactions ─────────────────────────────────────────────────
const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const newPage = async () => {
  const page = await desktop.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !expectedError(m.text()) && errors.push(m.text().slice(0, 160)));
  await applyMediaMode(page);
  return { page, errors };
};

// 2a. Collection: load more, filter drawer, active chips, sort, 404, unknown collection
{
  const { page, errors } = await newPage();
  await page.goto(`${BASE}/collections/all`, { waitUntil: 'domcontentloaded' });
  const cards = page.locator('main ul[aria-label="All products"] article');
  await cards.first().waitFor({ state: 'visible', timeout: 15000 });
  check('Collection shows first 8 products', (await cards.count()) === 8, `${await cards.count()} cards`);
  await page.getByRole('button', { name: 'Load more' }).click();
  check('Load more reveals 8 more products', (await cards.count()) === 16, `${await cards.count()} cards`);
  const countText = () => page.evaluate(() => {
    const m = document.querySelector('main');
    return [...m.querySelectorAll('span')].map((s) => s.textContent.trim()).find((t) => /^\d+ products?$/.test(t)) || '';
  });
  const before = await countText();

  await page.getByRole('button', { name: /Filter and sort/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Filter and sort' });
  check('Filter drawer opens', await waitVisible(dialog));
  await dialog.locator('label[for="filter-gender-boys"]').click();
  await dialog.getByRole('button', { name: 'Apply' }).click();
  check('Filter drawer closes after Apply', await waitGone(dialog));
  const chip = page.getByRole('button', { name: 'Remove filter Gender: Boys' });
  check('Active filter chip appears', await waitVisible(chip));
  const after = Number((await countText()).split(' ')[0]);
  check('Gender filter narrows results', after > 0 && after < Number(before.split(' ')[0]), `${before} → ${after}`);
  check('Filter badge shows active count', (await page.getByRole('button', { name: /Filter and sort/ }).innerText()).includes('1'));

  await chip.click();
  check('Removing chip restores all products', (await countText()) === before);

  // Sort low → high
  await page.locator('main select').first().selectOption('price-ascending');
  await page.waitForTimeout(150);
  const prices = await page.evaluate(() => [...document.querySelectorAll('main ul[aria-label="All products"] article')]
    .map((a) => Number((a.innerText.match(/Rs\.\s*([\d,]+\.\d{2})/) || [0, '0'])[1].replace(/,/g, ''))));
  const sorted = prices.every((p, i) => i === 0 || p >= prices[i - 1]);
  check('Sort price low → high orders the grid', prices.length > 1 && sorted, prices.slice(0, 6).join(', '));

  await page.goto(`${BASE}/collections/not-a-collection`, { waitUntil: 'domcontentloaded' });
  check('Unknown collection shows 404 page', await waitVisible(page.getByRole('heading', { name: 'This page took a detour' })));
  check('Collection interactions: no console errors', errors.length === 0, errors.join(' | '));
  await page.close();
}

// 2b. Product page → drawer → cart → wishlist
{
  const { page, errors } = await newPage();
  await page.goto(`${BASE}/products/${handle}`, { waitUntil: 'domcontentloaded' });
  const h1 = page.locator('main h1');
  await h1.waitFor({ state: 'visible', timeout: 15000 });
  check('PDP title matches the selected product', (await textOf(h1)).toLowerCase() === sampleTitle.toLowerCase(), `${await textOf(h1)} vs ${sampleTitle}`);
  check('PDP desktop gallery has 4 images', (await page.locator('main figure').count()) === 4, `${await page.locator('main figure').count()} figures`);
  check('PDP shows offer price (40% off)', (await page.locator('main').innerText()).includes('Buy 2'));

  // Accordion toggle
  const materialBtn = page.getByRole('button', { name: 'Material', exact: true });
  const openBefore = await materialBtn.getAttribute('aria-expanded');
  await materialBtn.click();
  check('PDP accordion toggles', (await materialBtn.getAttribute('aria-expanded')) !== openBefore);

  // Wishlist toggle
  const wishBtn = page.getByRole('button', { name: 'Add to wishlist' });
  await wishBtn.click();
  check('PDP wishlist button toggles on', (await page.getByRole('button', { name: 'Saved to wishlist' }).getAttribute('aria-pressed')) === 'true');
  check('Header wishlist count updates', (await page.locator('header a[href="/wishlist"]').getAttribute('aria-label')) === 'Wishlist, 1 items');

  // Size + quantity + add to cart (default qty is 1 → increase to 2)
  const sizeBtn = page.getByRole('radio', { name: '4-5 Years' });
  await sizeBtn.click();
  check('PDP size can be changed', (await sizeBtn.getAttribute('aria-checked')) === 'true');
  await page.getByRole('button', { name: /Increase quantity/ }).click();
  await page.getByRole('button', { name: 'Add to cart', exact: true }).first().click();
  const drawer = page.getByRole('dialog');
  check('Add to cart opens cart drawer', await waitVisible(drawer.getByRole('heading', { name: 'Your cart (2)' })));
  const drawerText = await textOf(drawer);
  check('Cart drawer shows chosen size and quantity', drawerText.includes('Size: 4-5 Years'), drawerText.slice(0, 120));
  check('Cart drawer applies Buy 2 Get 40% Off', /Buy 2 Get 40% Off applied on 1 pair/.test(drawerText) && /Total/.test(drawerText));
  check('Header cart count updates to 2', (await page.locator('header a[href="/cart"]').getAttribute('aria-label')) === 'Cart, 2 items');
  await page.keyboard.press('Escape');
  check('Cart drawer closes with Escape', await waitGone(drawer));

  // Cart page
  await page.goto(`${BASE}/cart`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: /Your cart/ }).waitFor({ state: 'visible', timeout: 10000 });
  const cartText = await textOf(page.locator('main'));
  check('Cart page lists the item with discount row', cartText.includes(sampleTitle) && cartText.includes('Buy 2 Get 40% Off') && cartText.includes('Size: 4-5 Years'));
  const inc = page.getByRole('button', { name: new RegExp(`Increase quantity for ${sampleTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`) });
  await inc.first().click();
  await page.waitForTimeout(150);
  check('Cart quantity stepper increases count to 3', (await page.locator('header a[href="/cart"]').getAttribute('aria-label')) === 'Cart, 3 items');
  check('Cart nudges to add one more for another pair', (await textOf(page.locator('main'))).includes('Add 1 more item to save up to'));
  await page.reload({ waitUntil: 'domcontentloaded' });
  check('Cart persists after reload (localStorage)', (await page.locator('header a[href="/cart"]').getAttribute('aria-label')) === 'Cart, 3 items');

  // Remove line → empty state
  await page.getByRole('button', { name: `Remove ${sampleTitle} (4-5 Years) from cart` }).click();
  check('Removing the line shows the empty cart state', await waitVisible(page.getByRole('heading', { name: 'Your cart is empty' })));

  // Wishlist page
  await page.goto(`${BASE}/wishlist`, { waitUntil: 'domcontentloaded' });
  await page.locator('main ul[aria-label="Wishlist products"] article').first().waitFor({ state: 'visible', timeout: 10000 });
  check('Wishlist page lists saved product', (await page.locator('main ul[aria-label="Wishlist products"] article').count()) === 1);
  await page.locator('main ul[aria-label="Wishlist products"] article button').first().click();
  check('Removing from wishlist shows empty state', await waitVisible(page.getByRole('heading', { name: 'Your wishlist is empty' })));
  check('PDP / cart / wishlist: no console errors', errors.length === 0, errors.join(' | '));
  await page.close();
}

// 2c. Search page
{
  const { page, errors } = await newPage();
  await page.goto(`${BASE}/search`, { waitUntil: 'domcontentloaded' });
  check('Search page opens with prompt and suggestions', await waitVisible(page.getByRole('heading', { name: 'Search results' })) && (await page.locator('main').innerText()).includes('Popular searches'));
  const input = page.locator('#search-page-input');
  await input.fill('dress');
  await page.getByRole('button', { name: 'Submit search' }).click();
  await page.waitForURL(/\/search\?q=dress/, { timeout: 8000 });
  const grid = page.locator('main ul[aria-label^="Results for"] article');
  await grid.first().waitFor({ state: 'visible', timeout: 8000 });
  const count = await grid.count();
  const status = await textOf(page.locator('main [role="status"]').first());
  check('Search returns matching products for “dress”', count > 0 && /found for “dress”/.test(status), status);
  check('Search input keeps the query', (await input.inputValue()) === 'dress');
  await input.fill('zzzzqqq');
  await page.getByRole('button', { name: 'Submit search' }).click();
  await page.waitForURL(/q=zzzzqqq/, { timeout: 8000 });
  check('Search shows empty state for no matches', await waitVisible(page.getByRole('heading', { name: 'No results for “zzzzqqq”' })));
  check('Search: no console errors', errors.length === 0, errors.join(' | '));
  await page.close();
}

// 2d. Auth, account, addresses, checkout (demo)
let orderId = '';
{
  const { page, errors } = await newPage();
  await page.goto(`${BASE}/account/orders`, { waitUntil: 'domcontentloaded' });
  await page.waitForURL(/\/account\/login\?redirect=/, { timeout: 8000 });
  check('Protected account route redirects to login', await waitVisible(page.getByRole('heading', { name: 'Login' })));

  await page.getByRole('button', { name: 'Sign in' }).click();
  const loginText = await textOf(page.locator('main'));
  check('Login validates empty fields', loginText.includes('Enter a valid email address.') && loginText.includes('Enter your password.'));
  await page.locator('#login-email').fill('nobody@example.com');
  await page.locator('#login-password').fill('wrongpass');
  await page.getByRole('button', { name: 'Sign in' }).click();
  check('Login rejects unknown demo account with a message', await waitVisible(page.getByRole('alert')));

  await page.getByRole('button', { name: 'Use demo account' }).click();
  await page.waitForURL(/\/account\/orders$/, { timeout: 8000 });
  check('Demo login returns to the requested account page', await waitVisible(page.getByRole('heading', { name: 'My Account' })));
  check('Orders page shows empty state for a fresh demo account', await waitVisible(page.getByRole('heading', { name: 'No orders yet' })));

  // Addresses
  await page.getByRole('navigation', { name: 'Account' }).getByRole('link', { name: 'Addresses' }).click();
  await page.waitForURL(/\/account\/addresses$/, { timeout: 8000 });
  await page.locator('#addr-line1').fill('12 Rose Villa, MG Road');
  await page.locator('#addr-city').fill('Pune');
  await page.locator('#addr-state').fill('Maharashtra');
  await page.locator('#addr-pin').fill('41100');
  await page.getByRole('button', { name: 'Save address' }).click();
  check('Address form validates PIN code', (await textOf(page.locator('main'))).includes('Enter a valid 6-digit PIN code.'));
  await page.locator('#addr-pin').fill('411001');
  await page.locator('#addr-default').check();
  await page.getByRole('button', { name: 'Save address' }).click();
  check('Address is saved and marked default', await waitVisible(page.getByText('12 Rose Villa, MG Road')) && (await textOf(page.locator('main'))).includes('Default'));

  // Overview
  await page.getByRole('navigation', { name: 'Account' }).getByRole('link', { name: 'Overview' }).click();
  await page.waitForURL(/\/account$/, { timeout: 8000 });
  const overview = await textOf(page.locator('main'));
  check('Account overview shows demo stats and details', overview.includes('Demo orders placed') && overview.includes('Saved address') && overview.includes('Wishlist') && overview.includes('demo@'));

  // Log out, then register a new demo account
  await page.getByRole('button', { name: 'Log out' }).click();
  await page.waitForURL(`${BASE}/`, { timeout: 8000 });
  await page.locator('header a[href="/account/login"]').first().waitFor({ state: 'visible', timeout: 8000 });
  await page.goto(`${BASE}/account/register`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Create account' }).click();
  const regEmpty = await textOf(page.locator('main'));
  check('Register validates required fields', regEmpty.includes('Enter your name.') && regEmpty.includes('Enter a valid email address.') && regEmpty.includes('Password must be at least 8 characters.'));
  await page.locator('#reg-name').fill('Test Parent');
  await page.locator('#reg-email').fill('test.parent@example.com');
  await page.locator('#reg-phone').fill('9812345678');
  await page.locator('#reg-password').fill('testpass99');
  await page.locator('#reg-confirm').fill('testpass98');
  await page.locator('#reg-terms').check();
  await page.getByRole('button', { name: 'Create account' }).click();
  check('Register catches mismatched passwords', (await textOf(page.locator('main'))).includes('Passwords do not match.'));
  await page.locator('#reg-confirm').fill('testpass99');
  await page.getByRole('button', { name: 'Create account' }).click();
  await page.waitForURL(/\/account$/, { timeout: 8000 });
  check('Register signs the new demo account in', (await textOf(page.locator('main'))).includes('Hi, Test Parent'));
  await page.getByRole('button', { name: 'Log out' }).click();
  await page.waitForURL(`${BASE}/`, { timeout: 8000 });
  await page.locator('header a[href="/account/login"]').first().waitFor({ state: 'visible', timeout: 8000 });

  // Forgot password demo
  await page.goto(`${BASE}/account/forgot`, { waitUntil: 'domcontentloaded' });
  await page.locator('#forgot-email').fill('bad');
  await page.getByRole('button', { name: 'Send reset link' }).click();
  check('Forgot password validates email', (await textOf(page.locator('main'))).includes('Enter a valid email address.'));
  await page.locator('#forgot-email').fill('parent@example.com');
  await page.getByRole('button', { name: 'Send reset link' }).click();
  check('Forgot password shows demo confirmation (no real email)', (await textOf(page.locator('main'))).includes('Check your inbox (not really)'));

  // Empty checkout
  await page.goto(`${BASE}/checkout`, { waitUntil: 'domcontentloaded' });
  check('Checkout with empty cart shows empty state', await waitVisible(page.getByRole('heading', { name: 'Your cart is empty' })));

  // Log back in as demo, add 2 units via PDP, then demo checkout
  await page.goto(`${BASE}/account/login`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Use demo account' }).click();
  await page.waitForURL(/\/account$/, { timeout: 8000 });
  await page.goto(`${BASE}/products/${handle}`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Increase quantity/ }).click();
  await page.getByRole('button', { name: 'Add to cart', exact: true }).first().click();
  await waitVisible(page.getByRole('dialog').getByRole('heading', { name: 'Your cart (2)' }));
  await page.keyboard.press('Escape');
  await page.goto(`${BASE}/checkout`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Checkout', exact: true }).waitFor({ state: 'visible', timeout: 10000 });
  const coText = await textOf(page.locator('main'));
  check('Checkout is clearly labelled demo (no real payment)', coText.includes('Demo checkout.') && coText.includes('no payment is collected'));
  check('Checkout prefills contact from the signed-in demo account', (await page.locator('#co-email').inputValue()).startsWith('demo@'));
  check(
    'Checkout prefills the saved default address',
    (await page.locator('#co-line1').inputValue()) === '12 Rose Villa, MG Road' && (await page.locator('#co-city').inputValue()) === 'Pune' && (await page.locator('#co-phone').inputValue()) === '9876543210',
  );
  await page.locator('#co-name').fill('');
  await page.locator('#co-pin').fill('');
  await page.getByRole('button', { name: 'Place demo order' }).click();
  const coErr = await textOf(page.locator('main'));
  check('Checkout validates required delivery fields', /Enter the recipient/.test(coErr) && coErr.includes('Enter a valid 6-digit PIN code.'));
  await page.locator('#co-phone').fill('9876543210');
  await page.locator('#co-name').fill('Demo Parent');
  await page.locator('#co-line1').fill('12 Rose Villa, MG Road');
  await page.locator('#co-city').fill('Pune');
  await page.locator('#co-state').fill('Maharashtra');
  await page.locator('#co-pin').fill('411001');
  const prepaidTotal = await textOf(page.locator('aside[aria-label="Order summary"]'));
  await page.locator('label:has(input[name="payment"][value="cod"])').click();
  await page.waitForTimeout(150);
  const codTotal = await textOf(page.locator('aside[aria-label="Order summary"]'));
  check('Choosing Cash on Delivery adds the ₹100 shipping fee', codTotal.includes('Rs. 100.00') && prepaidTotal !== codTotal);
  await page.getByRole('button', { name: 'Place demo order' }).click();
  check('Placing demo order shows confirmation', await waitVisible(page.getByRole('heading', { name: 'Demo order recorded' })));
  const confirm = await textOf(page.locator('main'));
  check('Confirmation clearly states it is a demonstration', confirm.includes('This is a demonstration only.') && confirm.includes('Cash on Delivery'));
  const orderLine = await page.getByText(/^Order DEMO-/).first().innerText();
  orderId = orderLine.replace('Order', '').trim();
  check('Demo order id is generated', /^DEMO-[A-Z0-9]+$/.test(orderId), orderId);
  check('Cart is emptied after placing the demo order', (await page.locator('header a[href="/cart"]').getAttribute('aria-label')) === 'Cart, 0 items');

  // Order history + detail
  await page.goto(`${BASE}/account/orders`, { waitUntil: 'domcontentloaded' });
  check('Demo order appears in account order history', await waitVisible(page.getByText(`Order ${orderId}`).first()));
  await page.getByRole('link', { name: 'View details' }).first().click();
  await page.waitForURL(new RegExp(`/account/orders/${orderId}$`), { timeout: 8000 });
  const detail = await textOf(page.locator('main'));
  check('Order detail shows item, address and demo notice', detail.includes(sampleTitle) && detail.includes('12 Rose Villa, MG Road') && detail.includes('Demo order — not a real purchase.'));
  await page.goto(`${BASE}/order/${orderId}`, { waitUntil: 'domcontentloaded' });
  check('Public /order/:id confirmation loads the stored demo order', await waitVisible(page.getByRole('heading', { name: 'Demo order', exact: true })) && (await textOf(page.locator('main'))).includes(orderId));
  check('Auth / account / checkout: no console errors', errors.length === 0, errors.join(' | '));
  await page.close();
}

// 2e. Contact, return portal, FAQ, policies, size guide & other info pages
{
  const { page, errors } = await newPage();
  await page.goto(`${BASE}/pages/contact`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Send Message' }).click();
  const cErr = await textOf(page.locator('main'));
  check('Contact form validates empty fields', cErr.includes('Please enter your name.') && cErr.includes('Please enter a valid email address.') && cErr.includes('Please tell us a little more'));
  await page.locator('#contact-name').fill('Test User');
  await page.locator('#contact-email').fill('test.user@example.com');
  await page.locator('#contact-phone').fill('9812345678');
  await page.locator('#contact-comment').fill('Do you have this dress in a bigger size?');
  await page.getByRole('button', { name: 'Send Message' }).click();
  const cDone = await textOf(page.locator('main'));
  check('Contact form shows honest demo success message', cDone.includes('Thanks, Test User!') && cDone.includes('no backend yet') && cDone.includes('actually sent'));

  await page.goto(`${BASE}/pages/return`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Submit request' }).click();
  const rErr = await textOf(page.locator('main'));
  check('Return portal validates required fields', rErr.includes('Enter your order number') && rErr.includes('Enter a valid email address.') && rErr.includes('Please choose a reason.'));
  await page.locator('#ret-order').fill(orderId || 'DEMO-TEST1');
  await page.locator('#ret-email').fill('test.user@example.com');
  await page.locator('#ret-item').fill('Bubble Dress (4-5 Years)');
  await page.locator('#ret-reason').selectOption('Other');
  await page.getByRole('button', { name: 'Submit request' }).click();
  check('Return portal requires a comment when reason is “Other”', (await textOf(page.locator('main'))).includes('Please add a short note'));
  await page.locator('#ret-comment').fill('Would like a different colour.');
  await page.locator('label:has(input[name="resolution"][value="refund"])').click();
  await page.getByRole('button', { name: 'Submit request' }).click();
  const rDone = await textOf(page.locator('main'));
  check('Return portal shows demo confirmation with reference', rDone.includes('Request captured (demo)') && /Reference: RET-/.test(rDone) && rDone.includes('no courier will contact you'));

  await page.goto(`${BASE}/pages/faq`, { waitUntil: 'domcontentloaded' });
  const secondQ = page.getByRole('button', { name: 'How do I place an order?' });
  await secondQ.click();
  check('FAQ accordion expands', (await secondQ.getAttribute('aria-expanded')) === 'true' && (await page.locator('main').innerText()).includes('choose the appropriate size'));

  for (const [path, title] of [
    ['/pages/about-us', 'About Us'], ['/pages/shipping-policy', 'Shipping Policy'],
    ['/pages/return-and-exchange-policy', 'Return And Exchange Policy'], ['/pages/privacy-policy', 'Privacy Policy'],
    ['/pages/terms-and-conditions', 'Terms And Conditions'], ['/pages/terms-and-conditions-page', 'Terms And Conditions'],
    ['/pages/frequently-asked-questions', 'Frequently Asked Questions'], ['/pages/blogs', 'Blogs'], ['/pages/sitemap', 'Sitemap'],
  ]) {
    await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
    const ok = await waitVisible(page.getByRole('heading', { level: 1, name: title }));
    check(`Info page heading on ${path}`, ok);
  }

  await page.goto(`${BASE}/pages/size-guide`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('tab', { name: 'Boys' }).click();
  const boysRow = await textOf(page.locator('main table tbody tr').first());
  check('Size guide tab switches to boys chart', (await page.getByRole('tab', { name: 'Boys' }).getAttribute('aria-selected')) === 'true' && boysRow.includes('22–23'), boysRow);
  check('Contact / returns / info pages: no console errors', errors.length === 0, errors.join(' | '));
  await page.close();
}

// 2f. Global 404
{
  const { page } = await newPage();
  await page.goto(`${BASE}/this-page-does-not-exist`, { waitUntil: 'domcontentloaded' });
  check('Unknown URL shows custom 404 page', await waitVisible(page.getByRole('heading', { name: 'This page took a detour' })));
  await page.close();
}
await desktop.close();

// ── 3. Mobile interactions (375px) ──────────────────────────────────────────
{
  const mobile = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  const page = await mobile.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !expectedError(m.text()) && errors.push(m.text().slice(0, 160)));
  await applyMediaMode(page);

  await page.goto(`${BASE}/collections/all`, { waitUntil: 'domcontentloaded' });
  await page.locator('main ul[aria-label="All products"] article').first().waitFor({ state: 'visible', timeout: 15000 });
  await page.getByRole('button', { name: /Filter and sort/ }).click();
  const drawer = page.getByRole('dialog', { name: 'Filter and sort' });
  check('Mobile: filter drawer opens', await waitVisible(drawer));
  await page.keyboard.press('Escape');
  check('Mobile: filter drawer closes with Escape', await waitGone(drawer));

  await page.goto(`${BASE}/products/${handle}`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { level: 1 }).waitFor({ state: 'visible', timeout: 15000 });
  const counter = page.locator('main [aria-live="polite"]').filter({ hasText: /\d+ \/ 4/ }).first();
  check('Mobile PDP: gallery counter starts at 1 / 4', (await textOf(counter)) === '1 / 4', await textOf(counter));
  await page.getByRole('button', { name: 'Next image' }).click();
  await page.waitForTimeout(700);
  check('Mobile PDP: next arrow advances slider', (await textOf(counter)) === '2 / 4', await textOf(counter));
  const sticky = await page.evaluate(() => [...document.querySelectorAll('main button')]
    .some((b) => b.textContent.trim() === 'Add to cart' && getComputedStyle(b.parentElement).position === 'fixed' && b.getClientRects().length > 0));
  check('Mobile PDP: sticky add-to-cart bar is fixed on screen', sticky);
  const stickyBtn = page.locator('main button').filter({ hasText: /^Add to cart$/ }).last();
  await stickyBtn.click();
  check('Mobile PDP: sticky Add to cart opens drawer', await waitVisible(page.getByRole('dialog').getByRole('heading', { name: 'Your cart (1)' })));
  check('Mobile interactions: no console errors', errors.length === 0, errors.join(' | '));
  await mobile.close();
}

await browser.close();
let fail = 0;
for (const [ok, name, detail] of results) {
  if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
}
console.log(`\n${results.length - fail}/${results.length} passed (media mode: ${MODE}, product: ${handle})`);
process.exit(fail ? 1 : 0);
