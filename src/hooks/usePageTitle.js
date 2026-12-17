import { useEffect } from 'react';
import brand from '../config/brand.js';

export const DEFAULT_TITLE = `${brand.tagline} – ${brand.name}`;

/** Sets document.title for the current page, e.g. "Dresses – yourbrand". */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} – ${brand.name}` : DEFAULT_TITLE;
  }, [title]);
}
