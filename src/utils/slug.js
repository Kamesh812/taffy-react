/** URL handle from a label, e.g. "Sets & Suits" → "sets-suits". */
export const slug = (s) => s.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
