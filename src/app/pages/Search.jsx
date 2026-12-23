import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Button from '../../components/ui/Button.jsx';
import SideDrawer from '../../components/ui/SideDrawer.jsx';
import ProductGrid from '../../components/shop/ProductGrid.jsx';
import ShopToolbar from '../../components/shop/ShopToolbar.jsx';
import ShopFilters from '../../components/shop/ShopFilters.jsx';
import { products, searchProducts } from '../../data/products/products.js';
import { SORT_OPTIONS, EMPTY_FILTERS, filterProducts, sortProducts, countActiveFilters } from '../../lib/shop.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Search.module.css';

const PAGE_SIZE = 12;
const SUGGESTIONS = ['dress', 'jacket', 'shorts', 'jumpsuit', 'shirt', 'party'];
const SEARCH_SORT = [
  { value: 'relevance', label: 'Relevance' },
  ...SORT_OPTIONS.filter((o) => !['featured', 'most-relevant'].includes(o.value)),
];

function sortResults(list, sort) {
  if (sort === 'relevance') return list;
  return sortProducts(list, sort);
}

function SearchView({ q }) {
  const [, setParams] = useSearchParams();
  const [input, setInput] = useState(q);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [draft, setDraft] = useState(EMPTY_FILTERS);
  const [sort, setSort] = useState('relevance');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [drawerOpen, setDrawerOpen] = useState(false);
  usePageTitle(q ? `Search results for “${q}”` : 'Search');

  const hits = useMemo(() => searchProducts(q), [q]);
  const results = useMemo(() => sortResults(filterProducts(hits, filters), sort), [hits, filters, sort]);

  const submit = (e) => {
    e.preventDefault();
    const term = input.trim();
    if (!term) return;
    setParams({ q: term });
  };
  const searchFor = (term) => setParams({ q: term });

  const active = countActiveFilters(filters);
  const visible = results.slice(0, limit);
  const clearAll = () => setFilters(EMPTY_FILTERS);

  const chips = [];
  if (filters.inStock) chips.push({ key: 'inStock', label: 'In stock', remove: () => setFilters({ ...filters, inStock: false }) });
  filters.genders.forEach((g) => chips.push({
    key: `g-${g}`, label: `Gender: ${g === 'girls' ? 'Girls' : 'Boys'}`, remove: () => setFilters({ ...filters, genders: filters.genders.filter((x) => x !== g) }),
  }));
  filters.sizes.forEach((s) => chips.push({
    key: `s-${s}`, label: `Size: ${s}`, remove: () => setFilters({ ...filters, sizes: filters.sizes.filter((x) => x !== s) }),
  }));
  if (filters.min !== '') chips.push({ key: 'min', label: `Min: Rs. ${filters.min}`, remove: () => setFilters({ ...filters, min: '' }) });
  if (filters.max !== '') chips.push({ key: 'max', label: `Max: Rs. ${filters.max}`, remove: () => setFilters({ ...filters, max: '' }) });

  return (
    <div className={styles.page}>
      <div className={`container ${styles.crumbs}`}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Search' }]} />
      </div>

      <header ref={revealGroup} className={`container ${styles.head}`}>
        <h1 className={styles.title}>Search results</h1>
        <form className={styles.form} role="search" onSubmit={submit}>
          <label htmlFor="search-page-input" className="visually-hidden">Search products</label>
          <input
            id="search-page-input"
            type="search"
            className={styles.input}
            placeholder="Search our store"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="off"
          />
          <button type="submit" className={styles.submit} aria-label="Submit search">
            <SearchIcon size={18} strokeWidth={1.75} aria-hidden />
          </button>
        </form>
        {q ? (
          <p className={styles.count} role="status">
            {results.length} {results.length === 1 ? 'result' : 'results'} found for “{q}”
          </p>
        ) : (
          <div className={styles.suggest}>
            <p>Popular searches:</p>
            <ul>
              {SUGGESTIONS.map((s) => (
                <li key={s}><button type="button" className={styles.chipBtn} onClick={() => searchFor(s)}>{s}</button></li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {q && (
        <section className={`container ${styles.results}`} aria-label="Search results">
          <ShopToolbar
            count={results.length}
            countLabel={`${results.length} ${results.length === 1 ? 'result' : 'results'}`}
            sort={sort}
            sortOptions={SEARCH_SORT}
            onSort={(v) => { setSort(v); setLimit(PAGE_SIZE); }}
            onOpenFilters={() => { setDraft(filters); setDrawerOpen(true); }}
            activeFilters={active}
          />

          {chips.length > 0 && (
            <div className={styles.chips}>
              {chips.map((c) => (
                <button key={c.key} type="button" className={styles.chip} onClick={c.remove} aria-label={`Remove filter ${c.label}`}>
                  {c.label}<X size={13} strokeWidth={2} aria-hidden />
                </button>
              ))}
              <button type="button" className={styles.clearAll} onClick={clearAll}>Clear all</button>
            </div>
          )}

          {visible.length > 0 ? (
            <div className={styles.gridWrap}>
              <ProductGrid products={visible} label={`Results for ${q}`} />
              {visible.length < results.length ? (
                <div ref={reveal} className={styles.more}>
                  <Button onClick={() => setLimit((n) => n + PAGE_SIZE)}>Load more</Button>
                  <p className={styles.showing}>Showing {visible.length} of {results.length}</p>
                </div>
              ) : results.length > PAGE_SIZE ? (
                <p className={`${styles.showing} ${styles.showingEnd}`}>You have seen all {results.length} results.</p>
              ) : null}
            </div>
          ) : (
            <div ref={revealGroup} className={styles.empty}>
              <h2 className={styles.emptyTitle}>{hits.length ? 'No products match these filters' : `No results for “${q}”`}</h2>
              <p className={styles.emptyText}>
                {hits.length
                  ? 'Try removing a filter or two to see more matches.'
                  : 'Check the spelling or try a more general word like “dress” or “jacket”.'}
              </p>
              {hits.length > 0 ? (
                <Button onClick={clearAll}>Clear filters</Button>
              ) : (
                <ul className={styles.emptyChips}>
                  {SUGGESTIONS.map((s) => (
                    <li key={s}><button type="button" className={styles.chipBtn} onClick={() => searchFor(s)}>{s}</button></li>
                  ))}
                </ul>
              )}
              <p className={styles.browse}><Link to="/collections/all">Or browse all products</Link></p>
            </div>
          )}
        </section>
      )}

      {!q && (
        <section ref={revealGroup} className={`container ${styles.idle}`}>
          <h2 className={styles.idleTitle}>Searching for something specific?</h2>
          <p className={styles.idleText}>Try a style, a colour or an occasion — or browse a category below.</p>
          <ul className={styles.idleChips}>
            {['dresses', 'tops', 'winterwear', 'jumpsuits', 'boys', 'birthday'].map((c) => (
              <li key={c}><Link className={styles.chipBtn} to={`/collections/${c}`}>{c.replace(/-/g, ' ')}</Link></li>
            ))}
          </ul>
        </section>
      )}

      <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} side="left" title="Filter and sort" titleId="search-filter-title">
        <ShopFilters
          products={hits.length ? hits : products}
          value={draft}
          onChange={setDraft}
          onClear={() => setDraft(EMPTY_FILTERS)}
          onApply={() => { setFilters(draft); setLimit(PAGE_SIZE); setDrawerOpen(false); }}
        />
      </SideDrawer>
    </div>
  );
}

export default function Search() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').trim();
  return <SearchView key={q} q={q} />;
}
