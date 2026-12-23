import { Link } from 'react-router-dom';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { COLLECTIONS } from '../../data/products/collections.js';
import { policies } from '../../data/content/info.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Sitemap.module.css';

const hasMeta = (handle) => Boolean(COLLECTIONS[handle]);

const GROUPS = [
  {
    title: 'Shop',
    links: [
      ['Home', '/'],
      ['All products', '/collections/all'],
      ['Collections', '/collections'],
      ['New arrivals', '/collections/new-arrivals'],
      ['Offers', '/collections/offers'],
      ['Search', '/search'],
    ],
  },
  {
    title: 'Girls',
    links: [
      ['Shop all girls', '/collections/girls'],
      ['Dresses', '/collections/dresses'],
      ['Tops', '/collections/tops'],
      ['Sets & Suits', '/collections/sets-suits'],
      ['Winterwear', '/collections/winterwear'],
      ['Jumpsuits', '/collections/jumpsuits'],
      ['Bottoms', '/collections/bottoms'],
      ['Nightwear', '/collections/nightwear'],
      ['Ethnic Wear', '/collections/ethnic-wear'],
      ['Lounge Wear', '/collections/lounge-wear'],
    ],
  },
  {
    title: 'Boys',
    links: [
      ['Shop all boys', '/collections/boys'],
      ['Boys Shirts', '/collections/boys-shirts'],
      ['Boys Trousers', '/collections/boys-trousers'],
      ['Boys Outer Jackets', '/collections/boys-outer-jackets'],
      ['Boys Cord Sets', '/collections/boys-cord-sets'],
      ['Shirts', '/collections/shirts'],
      ['Trousers', '/collections/trousers'],
      ['Outer Jackets', '/collections/outer-jackets'],
      ['Cord Sets', '/collections/cord-sets'],
    ],
  },
  {
    title: 'Occasions & Trends',
    links: [
      ['Birthday', '/collections/birthday'],
      ['Holiday', '/collections/holiday'],
      ['Playdate', '/collections/playdate'],
      ['Stand Out', '/collections/stand-out'],
      ['Party Wear', '/collections/party-wear'],
      ['Floral Fantasy', '/collections/floral-fantasy'],
      ['Resort Ready', '/collections/resort-ready'],
      ['Boss Girl', '/collections/boss-girl'],
      ['Girly Pop', '/collections/girly-pop'],
      ['Sparkle n Shine', '/collections/sparkle-n-shine'],
      ['Y2K Retro', '/collections/y2k-retro'],
      ['Elevated Essentials', '/collections/elevated-essentials'],
      ['Animal Print', '/collections/animal-print'],
      ['Street Wear', '/collections/street-wear'],
      ['Fusion', '/collections/fusion'],
      ['Pocket Friendly Fashion', '/collections/pocket-friendly-fashion'],
    ],
  },
  {
    title: 'Account',
    links: [
      ['Login', '/account/login'],
      ['Create account', '/account/register'],
      ['Forgot password', '/account/forgot'],
      ['My account', '/account'],
      ['Orders', '/account/orders'],
      ['Addresses', '/account/addresses'],
      ['Cart', '/cart'],
      ['Wishlist', '/wishlist'],
      ['Checkout (demo)', '/checkout'],
    ],
  },
  {
    title: 'Help & Information',
    links: [
      ['About Us', '/pages/about-us'],
      ['Contact Us', '/pages/contact'],
      ['FAQs', '/pages/faq'],
      ['Size Guide', '/pages/size-guide'],
      ['Return or Exchange (demo)', '/pages/return'],
      ['Blogs', '/pages/blogs'],
      [policies.shipping.title, `/pages/${policies.shipping.slug}`],
      [policies.returns.title, `/pages/${policies.returns.slug}`],
      [policies.privacy.title, `/pages/${policies.privacy.slug}`],
      [policies.terms.title, `/pages/${policies.terms.slug}`],
    ],
  },
];

export default function Sitemap() {
  usePageTitle('Sitemap');
  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Sitemap' }]} />
      <header ref={revealGroup} className={styles.head}>
        <h1 className={styles.title}>Sitemap</h1>
        <p className={styles.intro}>Every corner of the store, in one place.</p>
      </header>

      <div className={styles.grid}>
        {GROUPS.map((g) => (
          <section ref={reveal} key={g.title} className={styles.group} aria-labelledby={`sitemap-${g.title.replace(/[^a-z]+/gi, '-').toLowerCase()}`}>
            <h2 id={`sitemap-${g.title.replace(/[^a-z]+/gi, '-').toLowerCase()}`} className={styles.groupTitle}>{g.title}</h2>
            <ul className={styles.links}>
              {g.links.filter(([, to]) => !to.startsWith('/collections/') || hasMeta(to.split('/')[2])).map(([label, to]) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
