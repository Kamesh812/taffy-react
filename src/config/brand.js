/**
 * BRAND CONFIGURATION: the only file you need to edit to rebrand the site.
 *
 * Every value marked [PLACEHOLDER] must be replaced before the site goes public.
 * Components read from this object; brand text is never hard-coded anywhere else.
 */

const brand = {
  /* ── Identity ───────────────────────────────────────────── */
  name: 'ZALIO', // shown in the wordmark logo, page titles and the copyright line
  displayName: 'ZALIO Kids', // used in the About, FAQ and policy copy
  vendorLabel: 'ZALIO', // small line above each product title
  tagline: 'Stylish Kids Wear for Girls & Boys that Makes them Stand Out', // page <title> suffix (reference wording)

  /* ── Logo ───────────────────────────────────────────────── */
  // Leave `image` as null to use the text wordmark (Syne 600, brand pink).
  // To use a real logo, put the file in /public/images/logo/ and set e.g. '/images/logo/logo.svg'.
  // Measured logo box: 138×46 on desktop/tablet, 123×41 on mobile.
  logo: {
    image: null,
    alt: 'ZALIO',
  },

  /* ── Community block (the reference's "TAFFYLAND 🍭" section) ── */
  community: {
    name: 'ZALIOLAND', // heading shown as `${name} 🍭`
    whatsappUrl: '#community-link-placeholder', // [PLACEHOLDER] your WhatsApp community invite link
  },

  /* ── Footer contact details ([PLACEHOLDER] all of these) ───── */
  contact: {
    companyName: '[Company Name Pvt. Ltd.]',
    address: '[Street address, Area, City – PIN code]',
    officeHours: '10AM – 7PM',
    phone: '+91 00000 00000',
    phoneHours: '10AM – 7PM',
    email: 'support@zalio.example',
  },

  /* ── Figures quoted on the homepage ([PLACEHOLDER] replace with your own numbers) ── */
  stats: {
    ordersDispatched: '3 lakh +', // "Dispatched 3 lakh + orders"
    reviewCount: 2032, // "from 2032 reviews"
    reviewAverage: 4.6,
  },

  currency: { code: 'INR', prefix: 'Rs. ' },
  copyrightYear: 2026,
};

export default brand;
