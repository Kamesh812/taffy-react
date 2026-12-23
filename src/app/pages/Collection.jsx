import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { X } from 'lucide-react';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Button from '../../components/ui/Button.jsx';
import SideDrawer from '../../components/ui/SideDrawer.jsx';
import Img from '../../components/media/Img.jsx';
import ProductGrid from '../../components/shop/ProductGrid.jsx';
import ShopToolbar from '../../components/shop/ShopToolbar.jsx';
import ShopFilters from '../../components/shop/ShopFilters.jsx';
import CategoryStrip from '../../components/shop/CategoryStrip.jsx';
import NotFound from './NotFound.jsx';
import { resolveCollection, categoryStrip } from '../../data/products/collections.js';
import { EMPTY_FILTERS, filterProducts, sortProducts, countActiveFilters, sortLabel } from '../../lib/shop.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Collection.module.css';

const PAGE_SIZE = 8;

function CollectionView({ handle }) {
  const collection = resolveCollection(handle);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [draft, setDraft] = useState(EMPTY_FILTERS);
  const [sort, setSort] = useState('featured');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [drawerOpen, setDrawerOpen] = useState(false);
  usePageTitle(collection ? collection.title : 'Collection not found');

  const base = useMemo(() => collection?.products || [], [collection]);
  const results = useMemo(() => sortProducts(filterProducts(base, filters), sort), [base, filters, sort]);

  if (!collection) return <NotFound />;

  const active = countActiveFilters(filters);
  const visible = results.slice(0, limit);
  const openDrawer = () => { setDraft(filters); setDrawerOpen(true); };
  const applyDraft = () => { setFilters(draft); setLimit(PAGE_SIZE); setDrawerOpen(false); };
  const clearDraft = () => setDraft(EMPTY_FILTERS);
  const clearAll = () => { setFilters(EMPTY_FILTERS); setLimit(PAGE_SIZE); };

  // Active filter chips
  const chips = [];
  if (filters.inStock) chips.push({ key: 'inStock', label: 'In stock', remove: () => setFilters({ ...filters, inStock: false }) });
  filters.genders.forEach((g) => chips.push({
    key: `g-${g}`,
    label: `Gender: ${g === 'girls' ? 'Girls' : 'Boys'}`,
    remove: () => setFilters({ ...filters, genders: filters.genders.filter((x) => x !== g) }),
  }));
  filters.sizes.forEach((s) => chips.push({
    key: `s-${s}`,
    label: `Size: ${s}`,
    remove: () => setFilters({ ...filters, sizes: filters.sizes.filter((x) => x !== s) }),
  }));
  if (filters.min !== '') chips.push({ key: 'min', label: `Min: Rs. ${filters.min}`, remove: () => setFilters({ ...filters, min: '' }) });
  if (filters.max !== '') chips.push({ key: 'max', label: `Max: Rs. ${filters.max}`, remove: () => setFilters({ ...filters, max: '' }) });

  return (
    <div className={styles.page}>
      <section className={styles.banner} aria-labelledby="collection-title">
        <Img
          src={collection.banner.src}
          alt=""
          ratio={[16, 7]}
          sizes="100vw"
          maxWidth={2400}
          priority
          className={styles.bannerImg}
          style={{ objectPosition: collection.banner.pos }}
        />
        <div className={styles.bannerShade} aria-hidden />
        <div className={`container ${styles.bannerInner}`}>
          <Breadcrumbs
            tone="light"
            items={[
              { label: 'Home', to: '/' },
              { label: 'Shop', to: '/collections' },
              { label: collection.title },
            ]}
          />
          <div className={styles.bannerText}>
            <h1 id="collection-title" className={styles.title}>{collection.title}</h1>
            <p className={styles.bannerCount}>{base.length} {base.length === 1 ? 'product' : 'products'}</p>
          </div>
        </div>
      </section>

      <section className={`container ${styles.shop}`} aria-label={`${collection.title} products`}>
        <ShopToolbar
          count={results.length}
          sort={sort}
          onSort={(v) => { setSort(v); setLimit(PAGE_SIZE); }}
          onOpenFilters={openDrawer}
          activeFilters={active}
        />

        {chips.length > 0 && (
          <div className={styles.chips}>
            {chips.map((c) => (
              <button key={c.key} type="button" className={styles.chip} onClick={c.remove} aria-label={`Remove filter ${c.label}`}>
                {c.label}
                <X size={13} strokeWidth={2} aria-hidden />
              </button>
            ))}
            <button type="button" className={styles.clearAll} onClick={clearAll}>Clear all</button>
          </div>
        )}

        {visible.length > 0 ? (
          <div className={styles.gridWrap}>
            <ProductGrid products={visible} label={`${collection.title} products`} />
            {visible.length < results.length ? (
              <div ref={reveal} className={styles.more}>
                <Button className={styles.loadMore} onClick={() => setLimit((n) => n + PAGE_SIZE)}>
                  Load more
                </Button>
                <p className={styles.showing} aria-live="polite">Showing {visible.length} of {results.length}</p>
              </div>
            ) : results.length > PAGE_SIZE ? (
              <p className={`${styles.showing} ${styles.showingEnd}`}>You have seen all {results.length} products.</p>
            ) : null}
          </div>
        ) : (
          <div ref={revealGroup} className={styles.empty}>
            <h2 className={styles.emptyTitle}>No products found</h2>
            <p className={styles.emptyText}>Try removing a filter or two to see more from this collection.</p>
            <Button onClick={clearAll}>Clear all filters</Button>
          </div>
        )}
      </section>

      <div className={`container ${styles.stripWrap}`}>
        <CategoryStrip items={categoryStrip} />
      </div>

      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side="left"
        title="Filter and sort"
        titleId="collection-filter-title"
        footer={<p className={styles.drawerNote}>{results.length} of {base.length} products match</p>}
      >
        <ShopFilters products={base} value={draft} onChange={setDraft} onClear={clearDraft} onApply={applyDraft} />
      </SideDrawer>

      <span className="visually-hidden" aria-live="polite">Sorted by {sortLabel(sort)}</span>
    </div>
  );
}

export default function Collection() {
  const { handle } = useParams();
  return <CollectionView key={handle} handle={handle} />;
}
