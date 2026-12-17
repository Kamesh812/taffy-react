/** Only allow in-app redirect paths (never protocol-relative or external URLs). */
export const safeRedirect = (raw, fallback = '/account') => (
  raw && raw.startsWith('/') && !raw.startsWith('//') && !raw.startsWith('/\\') ? raw : fallback
);
