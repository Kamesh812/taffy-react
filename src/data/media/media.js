/**
 * LIVE MEDIA: licensed photos and video served from the Pexels and Unsplash CDNs (both licences allow
 * free commercial use and hot-linking; see docs/IMAGES.md). Every entry here overrides the local file at the
 * same path in src/data/media/images.js. If a remote file ever fails to load, components fall back to that
 * local file automatically, so nothing is ever left empty.
 *
 * To use your own photo instead: delete its entry here and save your file at the local path.
 * Every photo below was chosen by eye for its slot. None comes from the reference site.
 */

// ── CDN URL builders (exact crop to the slot's ratio, sized per srcset width) ──
const pexels = (id) => ({
  provider: 'Pexels',
  page: `https://www.pexels.com/photo/${id}/`,
  url: (w, h) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`,
});
const unsplash = (id, page) => ({
  provider: 'Unsplash',
  page: page ? `https://unsplash.com/photos/${page}` : `https://images.unsplash.com/photo-${id}`,
  url: (w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=faces,entropy&q=70&w=${w}&h=${h}`,
});
const P = pexels;
const U = unsplash;

// ── Hero video (Pexels video 6724073, "Children Posing at the Camera", cottonbro studio) ──
export const heroVideo = {
  desktop: 'https://videos.pexels.com/video-files/6724073/6724073-hd_1366_720_25fps.mp4', // 1366×720
  mobile: 'https://videos.pexels.com/video-files/6724073/6724073-sd_960_506_25fps.mp4', // 960×506 (smaller file), centre-cropped to the 450px mobile hero
  poster: (w) => `https://images.pexels.com/videos/6724073/pexels-photo-6724073.jpeg?auto=compress&cs=tinysrgb&w=${w}`,
  page: 'https://www.pexels.com/video/children-posing-at-the-camera-6724073/',
  provider: 'Pexels',
  creator: 'cottonbro studio',
};

// ── Products: [main photo, second photo of the same shoot or null]. With null, the hover and
//    gallery detail images are close-up crops of the main photo. ──
const products = {
  // Main Character Fits.
  'woven-sleeveless-textured-rose-applique-detail-bubble-dress-purple': [P(27604247), null],
  'knit-sleeveless-statement-twisted-bow-detail-crop-top-yellow': [P(4711737), null],
  'knit-sleeveless-statement-rose-applique-detail-a-line-party-dress-blue': [P(12159459), null],
  'knit-sleeveless-statement-bow-detail-a-line-dress-red': [P(30168800), P(30168792)],
  'woven-organza-sleeveless-rose-detail-party-top-pink': [P(29138550), null],
  'knit-sleeveless-statement-rose-applique-detail-a-line-party-dress-pink': [P(13872941), null],
  'knit-full-sleeves-inner-with-checkered-print-dungaree-dress-multi': [P(9393048), null],
  'knit-fur-sleeveless-halter-top-with-solid-pants-set-wine-purple': [P(13738926), null],
  'knit-sleeveless-statement-organza-bow-detail-a-line-dress-black-and-white': [P(14577917), null],
  'knit-sleeveless-shimmer-pattern-off-shoulder-bow-detail-gathered-panels-dress-black-and-silver': [P(25823555), null],
  'woven-organza-full-sleeves-twist-detail-shirt-with-matching-inner-and-sequin-skirt-set-purple': [P(18476125), null],
  'woven-tweed-full-sleeves-frill-at-neck-with-bow-detail-dress-green-and-white': [P(28456632), null],
  // Too Cool to Pay More
  'knitted-denim-pocket-detail-barrel-leg-full-length-pant-grey': [P(24797009), null],
  'knit-sleeveless-holographic-asymmetric-layered-party-dress-multi': [P(8421992), P(8421965)],
  'woven-sleeveless-embroidery-detail-top-white-multi': [P(7385454), null],
  'knit-sleeveless-back-tie-up-detail-singlet-top-and-matching-shorts-set-green-and-white': [P(7303037), P(7303035)],
  'knit-textured-sleeveless-bow-detail-top-and-matching-shorts-pink': [P(14937556), P(14930872)],
  'satin-woven-sleeveless-bow-detailed-singlet-party-crop-top-red': [P(5631404), null],
  'woven-full-sleeves-wrap-around-lace-detail-top-red': [U('1578897367107-2828e351c8a8', 'kPXq-jxhMkk'), U('1578897366846-358bb1c2412a', 'yf-J_iKlFpY')],
  'knit-sleeveless-flower-detail-tank-top-and-tape-detail-tiered-skirt-blue-white': [P(8421991), null],
  'knit-sleeveless-keyhole-detail-crop-top-and-matching-tulip-shorts-set-purple-white': [P(7330388), P(7330614)],
  'knit-sleeveless-bow-detail-peplum-top-purple': [P(16725472), null],
  'knit-sleeveless-side-cut-out-ruched-dress-pink-and-white': [U('1611003967145-fb3960072424', '-4fmUtn5x8A'), null],
  'woven-sleeveless-solid-bow-detail-crop-top-and-pant-set-yellow': [P(4714770), P(4714330)],
  // BIG STYLE. BIGGER DISCOUNTS.
  'asymmetric-neck-party-crop-top-and-pleated-shorts-set-black': [P(36909928), null],
  'graphics-printed-sleeveless-crop-puffer-jacket-white-multi': [P(15031621), null],
  'graffiti-theme-printed-full-sleeves-sweatshirt-multi': [P(10495939), null],
  'solid-full-sleeves-one-shoulder-crop-top-and-leaf-printed-pant-set-pink-black': [P(7329630), null],
  'graphic-printed-full-sleeve-sweatshirt-black': [P(28808342), P(28808534)],
  'textured-full-sleeves-collared-jacket-with-tie-up-belt-lilac': [P(28808348), P(28808420)],
  'full-sleeves-bomber-jacket-black-pink': [P(11125120), null],
  'floral-patch-work-printed-full-sleeves-jacket-with-matching-skirt-and-solid-crop-top-set-black-white': [P(12158341), null],
  'velvet-embossed-regnal-sleeves-sweatshirt-blue': [P(39134504), null],
  'sequin-embellished-printed-halter-neck-party-dress-red-cream': [P(39917775), null],
  'shoulder-tie-up-party-crop-top-and-matching-calf-length-skirt-set-silver': [P(30267793), null],
  'text-printed-sweatshirt-green': [P(19418966), null],
};

// ── Everything else, keyed by the local path it replaces (alt text describes the photo) ──
const slots = {
  // 7 Too Cute to Play Basic.
  '/images/categories/girls/whole-look.jpg': [U('1649318100379-1734db7be867', 'BSUH-FSrGw4'), 'Girl in a white T-shirt and grey leggings posing in a studio'],
  '/images/categories/girls/dresses.jpg': [U('1759313560250-3bb4bc1d10bc', 'GJ9ed5kqWqs'), 'Girl in a starry blue party dress with hair buns'],
  '/images/categories/girls/tops.jpg': [U('1777421025492-dd160fceb608'), 'Girl in a white tank top with arms crossed'],
  '/images/categories/girls/jumpsuits.jpg': [P(5560013), 'Child in a jacket and jeans standing in a studio'],
  '/images/categories/girls/bottoms.jpg': [U('1649318096524-e205823411ad', 'tfx8Xc13k8k'), 'Girl in a white T-shirt and pink leggings'],
  '/images/categories/girls/jacket.jpg': [P(9511985), 'Two girls in winter jackets and beanies'],
  // 8 For Not Your Average Boy.
  '/images/categories/boys/shirts.jpg': [P(1619815), 'Boy in a stylish shirt posing on a chair'],
  '/images/categories/boys/trouser.jpg': [P(29423629), 'Boy in smart-casual trousers posing on a chair'],
  '/images/categories/boys/outer-jacket.jpg': [P(15227236), 'Boy in an urban jacket posing in a studio'],
  '/images/categories/boys/cord-sets.jpg': [P(18493896), 'Boy in a matching outfit with cap and sunglasses'],
  // 10 Full-width banner
  '/images/general/full-banner.jpg': [P(5560083), 'Two kids in plaid and denim against a blue wall'],
  '/images/general/full-banner-mobile.jpg': [P(6261878), 'Four kids in casual layers posing together'],
  // 11 See What's Trending!
  '/images/collections/trends/resort-ready.jpg': [U('1590480598135-3be152c87913', 'du2JnmcSvX0'), 'Girl in a floral tank top and white sun hat'],
  '/images/collections/trends/y2k-retro.jpg': [P(18545044), 'Boy in sunglasses and a cap striking a pose'],
  '/images/collections/trends/floral-fantasy.jpg': [P(41518410), 'Girl in a floral dress in a studio'],
  '/images/collections/trends/sparkle-and-shine.jpg': [U('1759313560222-b73784cd42f6', 'zuK_H5oXkOw'), 'Girl in a sparkly party dress smiling'],
  // 12 Image with text
  '/images/general/too-cool-for-school.jpg': [P(36909815), 'Boy in a sharp black suit posing in a studio'],
  // 13 Wardrobe Goal 24/7
  '/images/collections/occasions/stand-out.jpg': [P(31914073), 'Child in a black suit against a red backdrop'],
  '/images/collections/occasions/birthday-look.jpg': [U('1768766928448-079971dcd07b'), 'Girl in a pink party dress with birthday balloons'],
  '/images/collections/occasions/holiday.jpg': [U('1780572245052-87b9e9cf298b'), 'Child in a white dress on a sandy beach'],
  '/images/collections/occasions/playdate.jpg': [P(31746710), 'Two children in casual outfits posing together'],
  // 16 Community block
  '/images/general/community.jpg': [P(28246497), 'Girl in a stylish dress and sunglasses'],
};

/**
 * Remote media for a local path, or null.
 * Returns { url(w, h), page, provider, alt?, zoom? }; zoom > 1 means "show a closer crop".
 */
export function remoteFor(localPath) {
  const slot = slots[localPath];
  if (slot) return { ...slot[0], alt: slot[1] };
  const m = localPath.match(/^\/images\/products\/(.+)-([1-4])\.jpg$/);
  if (m && products[m[1]]) {
    const [a, b] = products[m[1]];
    const n = Number(m[2]);
    if (n === 1) return { ...a };
    if (n === 2) return b ? { ...b } : { ...a, zoom: 1.45, focus: '50% 30%' };
    if (n === 3) return { ...a, zoom: 1.7, focus: '50% 25%' };
    return b ? { ...b, zoom: 1.6, focus: '50% 35%' } : { ...a, zoom: 1.9, focus: '50% 60%' };
  }
  return null;
}

/** For docs/IMAGES.md: every remote slot with its source page. */
export const remoteIndex = { products, slots, heroVideo };
