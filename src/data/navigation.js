/** Main menu: same tree and wording as the reference (DESIGN-SPEC.md §2). */
import { AGE_GROUPS } from './products.js';

const slug = (s) => s.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const col = (label, handle = slug(label)) => ({ label, href: `/collections/${handle}` });

export const mainMenu = [
  col('New Arrival', 'new-arrivals'),
  { label: 'Shop By Offers', href: '/collections/offers', children: [col('EOSS', 'eoss'), col('40% OFF', 'store-exclusives')] },
  { label: 'Shop By Age', href: '/collections', children: AGE_GROUPS.map((a) => col(a, `age-${a.split(' ')[0]}`)) },
  col('Girls'),
  col('Boys'),
  {
    label: 'Shop by Category',
    href: '/collections/all',
    children: ['Sets & Suits', 'Dresses', 'Tops', 'Winterwear', 'Jumpsuits', 'Bottoms', 'Nightwear'].map((l) => col(l)),
  },
  {
    label: 'Shop by Occasion',
    href: '/collections/occasions',
    children: [col('Birthday'), col('holiday'), col('playdate'), col('stand out'), col('Casual wear')],
  },
  {
    label: 'Trends',
    href: '/collections/trends',
    children: ['Floral fantasy', 'Resort Ready', 'Boss Girl', 'Girly pop', 'Sparkle n shine', 'Y2K retro', 'Elevated Essentials', 'Animal print'].map((l) => col(l)),
  },
  { label: 'Login', href: '/account/login' },
];

export const footerMenus = {
  about: [
    { label: 'About Us', href: '/pages/about-us' },
    { label: 'Sitemap', href: '/pages/sitemap' },
    { label: 'Blogs', href: '/pages/blogs' },
    { label: 'Contact Us', href: '/pages/contact' },
  ],
  help: [
    { label: 'Terms And Conditions', href: '/pages/terms-and-conditions' },
    { label: 'Return And Exchange Policy', href: '/pages/return-and-exchange-policy' },
    { label: 'Shipping Policy', href: '/pages/shipping-policy' },
    { label: 'Privacy Policy', href: '/pages/privacy-policy' },
    { label: 'FAQ', href: '/pages/faq' },
    { label: 'Return', href: '/pages/return' },
  ],
};
