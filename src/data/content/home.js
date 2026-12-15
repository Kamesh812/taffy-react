/**
 * Homepage content, in the reference's order and wording (docs/DESIGN-SPEC.md §4).
 * Brand-specific words come from src/config/brand.js; images from src/data/media/images.js.
 */
import brand from '../../config/brand.js';
import { girlsTiles, boysTiles, trendTiles, occasionTiles } from '../media/images.js';

export const announcement = { text: 'Buy 2 Get 40% Off', href: '/collections/store-exclusives' };

// Words the reference shows inside its hero video, recreated as HTML over the replacement video
export const heroText = ['Young. Wild.', 'Well Dressed.'];

export const carousels = {
  mainCharacter: { heading: 'Main Character Fits.', link: { label: 'Shop Latest', href: '/collections/new-arrivals' }, collection: 'main-character-fits' },
  tooCool: {
    heading: 'Too Cool to Pay More',
    subheading: 'Flat 40% Off — No Minimum Purchase!',
    link: { label: 'Shop Store Exclusives', href: '/collections/store-exclusives' },
    collection: 'too-cool-to-pay-more',
  },
  bigStyle: { heading: 'BIG STYLE. BIGGER DISCOUNTS.', collection: 'big-style-bigger-discounts' },
};

const tile = (images) => (label, key, href) => ({ label, image: images[key], href });
const g = tile(girlsTiles), b = tile(boysTiles), t = tile(trendTiles), o = tile(occasionTiles);

export const girls = {
  heading: 'Too Cute to Play Basic.',
  tiles: [
    g('whole look', 'whole-look', '/collections/sets-suits'),
    g('Dresses', 'dresses', '/collections/dresses'),
    g('Tops', 'tops', '/collections/tops'),
    g('Jumpsuits', 'jumpsuits', '/collections/jumpsuits'),
    g('Bottoms', 'bottoms', '/collections/bottoms'),
    g('Jacket', 'jacket', '/collections/winterwear'),
  ],
};

export const boys = {
  heading: 'For Not Your Average Boy.',
  tiles: [
    b('Shirts', 'shirts', '/collections/boys-shirts'),
    b('Trouser', 'trouser', '/collections/boys-trousers'),
    b('Outer Jacket', 'outer-jacket', '/collections/boys-outer-jackets'),
    b('Cord sets', 'cord-sets', '/collections/boys-cord-sets'),
  ],
};

export const scrollingText = 'Too cool for school';

// Words the reference shows inside its banner artwork, recreated as HTML
export const fullBannerText = { lines: ['TEEN TEE', 'Vogue'], href: '/collections/tops' };

export const trending = {
  heading: "See What's Trending!",
  tiles: [
    t('Resort Ready', 'resort-ready', '/collections/resort-ready'),
    t('Y2K Retro', 'y2k-retro', '/collections/y2k-retro'),
    t('Floral fantasy', 'floral-fantasy', '/collections/floral-fantasy'),
    t('Sparkle And Shine', 'sparkle-and-shine', '/collections/sparkle-n-shine'),
  ],
};

// Words the reference shows inside its "Too Cool for School" artwork, recreated as HTML
export const tooCoolPanel = { title: ['Too Cool', 'for School'], kicker: 'For kids who make the', struck: 'rules', end: 'trends', href: '/collections/new-arrivals' };

export const wardrobe = {
  heading: 'Wardrobe Goal 24/7',
  subheading: 'For all occasions of your little ones',
  tiles: [
    o('stand out', 'stand-out', '/collections/stand-out'),
    o('Birthday Look', 'birthday-look', '/collections/birthday'),
    o('holiday', 'holiday', '/collections/holiday'),
    o('playdate', 'playdate', '/collections/playdate'),
  ],
};

export const trustBadges = [
  { icon: 'smile', title: 'Happy customer', text: `Dispatched ${brand.stats.ordersDispatched} orders` },
  { icon: 'truck', title: 'Express Delivery', text: 'Across India in 48 hours' },
  { icon: 'refund', title: 'Easy Refund', text: 'No questions asked' },
  { icon: 'return', title: 'Easy Returns', text: 'Free pick up' },
];

export const reviewsHeading = 'Let customers speak for us';

export const community = {
  // Panel artwork text (the reference shows these words inside its image)
  panel: {
    kicker: 'Join our WhatsApp community',
    name: brand.community.name,
    text: 'Where parents get exclusive offers and giveaways, fashion updates, and styling tips!',
  },
  heading: `${brand.community.name} 🍭`,
  body: [
    'Indulge in a world of latest fashion and vibrant flavours! 🍬',
    `Join us in the ${brand.community.name.charAt(0) + brand.community.name.slice(1).toLowerCase()} WhatsApp community, where fashion enthusiasts unite to share the joy of all things sweet deals!`,
  ],
  href: brand.community.whatsappUrl,
};
