// Small form validators shared by the demo forms (contact, checkout, account, addresses, returns).

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());

/** Indian mobile number: 10 digits starting 6–9, optionally prefixed with +91 / 0. */
export const isPhone = (value) => {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits);
};

export const isPin = (value) => /^\d{6}$/.test(String(value || '').trim());

export const hasValue = (value, min = 1) => String(value || '').trim().length >= min;

/** Collects messages for a { field: [value, message, test] } map; returns { errors, ok }. */
export function runValidators(fields) {
  const errors = {};
  Object.entries(fields).forEach(([name, [value, message, valid]]) => {
    if (!valid(value)) errors[name] = message;
  });
  return { errors, ok: Object.keys(errors).length === 0 };
}
