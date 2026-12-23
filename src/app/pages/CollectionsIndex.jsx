import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Img from '../../components/media/Img.jsx';
import { collectionTiles, resolveCollection, collectionImages } from '../../data/products/collections.js';
import brand from '../../config/brand.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './CollectionsIndex.module.css';

// Give a few tiles their own photo so neighbouring tiles don't repeat the same banner.
const TILE_IMAGE = {
  'store-exclusives': collectionImages.standOut,
  latest: collectionImages.resort,
  all: collectionImages.birthday,
};

/** /collections — "Every Moment, Every Style": big square photo tiles with a white label bar (reference layout). */
export default function CollectionsIndex() {
  usePageTitle('Collections');
  const tiles = collectionTiles.map((t) => {
    const c = resolveCollection(t.handle);
    return { ...t, image: TILE_IMAGE[t.handle] || c?.banner.src, count: c?.products.length || 0 };
  });

  return (
    <div>
      <section ref={revealGroup} className={`container ${styles.head}`}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Collections' }]} className={styles.crumbs} />
        <h1 className={styles.title}>Every Moment, Every Style</h1>
        <p className={styles.intro}>
          at {brand.name} you&apos;ll find a delightful assortment of clothing and accessories designed to make every
          moment memorable. From playdates at the park to special occasions, we have the perfect ensemble for every adventure.
        </p>
      </section>

      <section className={`container ${styles.gridWrap}`} aria-label="All collections">
        <ul className={styles.grid}>
          {tiles.map((t) => (
            <li key={t.handle} ref={reveal} className={styles.cell}>
              <Link to={`/collections/${t.handle}`} className={styles.tile} aria-label={`${t.label} — ${t.count} products`}>
                <Img src={t.image} alt="" ratio={[1, 1]} sizes="(min-width: 1068px) 31vw, (min-width: 768px) 46vw, 92vw" maxWidth={1080} className={styles.img} />
                <span className={styles.labelBar}>
                  <span className={styles.label}>{t.label}</span>
                  <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
