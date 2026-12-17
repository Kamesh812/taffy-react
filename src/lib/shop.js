// Collection filtering and sorting helpers (pure functions, also reused by search).

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'most-relevant', label: 'Most relevant' },
  { value: 'best-selling', label: 'Best selling' },
  { value: 'title-ascending', label: 'Alphabetically, A-Z' },
  { value: 'title-descending', label: 'Alphabetically, Z-A' },
  { value: 'price-ascending', label: 'Price, low to high' },
  { value: 'price-descending', label: 'Price, high to low' },
  { value: 'created-ascending', label: 'Date, old to new' },
  { value: 'created-descending', label: 'Date, new to old' },
];

export const EMPTY_FILTERS = { inStock: false, genders: [], sizes: [], min: '', max: '' };

export const sortLabel = (value) => (SORT_OPTIONS.find((o) => o.value === value) || SORT_OPTIONS[0]).label;

/** Apply the Stock, Gender, Size (Age Group) and Price filters. */
export function filterProducts(products, filters) {
  const min = filters.min === '' || filters.min === null ? null : Number(filters.min);
  const max = filters.max === '' || filters.max === null ? null : Number(filters.max);
  return products.filter((p) => {
    if (filters.inStock && !p.sizes.some((s) => s.available)) return false;
    if (filters.genders.length && !filters.genders.includes(p.gender)) return false;
    if (filters.sizes.length && !p.sizes.some((s) => s.available && filters.sizes.includes(s.label))) return false;
    if (min !== null && Number.isFinite(min) && p.price < min) return false;
    if (max !== null && Number.isFinite(max) && p.price > max) return false;
    return true;
  });
}

/** Sort a copy of the list. Featured keeps catalogue order. */
export function sortProducts(products, sort) {
  const list = [...products];
  switch (sort) {
    case 'most-relevant':
    case 'best-selling':
      return list.sort((a, b) => b.popularity - a.popularity);
    case 'title-ascending':
      return list.sort((a, b) => a.title.localeCompare(b.title));
    case 'title-descending':
      return list.sort((a, b) => b.title.localeCompare(a.title));
    case 'price-ascending':
      return list.sort((a, b) => a.price - b.price || a.title.localeCompare(b.title));
    case 'price-descending':
      return list.sort((a, b) => b.price - a.price || a.title.localeCompare(b.title));
    case 'created-ascending':
      return list.sort((a, b) => a.createdAt - b.createdAt);
    case 'created-descending':
      return list.sort((a, b) => b.createdAt - a.createdAt);
    case 'featured':
    default:
      return list;
  }
}

/** Count of active filter options (used for the badge on the Filter and sort button). */
export function countActiveFilters(filters) {
  return (filters.inStock ? 1 : 0) + filters.genders.length + filters.sizes.length + (filters.min !== '' ? 1 : 0) + (filters.max !== '' ? 1 : 0);
}
