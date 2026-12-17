/**
 * Copy for the informational pages (about, FAQ, policies, size guide, blogs) and the demo return portal.
 * Wording follows the reference storefront's public pages, with brand-specific details read from
 * src/config/brand.js. Policy text is sample copy for this demo — have it reviewed before going live.
 */
import brand from '../../config/brand.js';

const c = brand.contact;
const NAME = brand.displayName;

export const POLICY_NOTE = 'Sample policy copy for this demo storefront — review and adapt it for your business before launch.';

const contactLine = `If you have any questions, email us at ${c.email} or call ${c.phone} (${c.phoneHours}), Monday to Saturday.`;

// ── About Us ────────────────────────────────────────────────────────────────
export const about = {
  title: 'About Us',
  intro: [
    `${NAME} was born from a simple idea: kids' clothing should be as joyful, expressive and full of personality as the kids who wear it. What started as a small family project has grown into a fashion-forward label for girls and boys — designed for playdates, birthdays, holidays and every ordinary day worth celebrating.`,
    'Every drop is put together with care, keeping the latest trends and timeless pieces within easy reach of parents across India.',
  ],
  sections: [
    {
      heading: 'Our Philosophy',
      paragraphs: [
        "We believe getting dressed should be the best part of a child's day. That's why every piece is designed to be comfortable enough for cartwheels, durable enough for the playground and stylish enough for the spotlight.",
        'We keep our silhouettes playful, our fabrics soft and our colours bold — so little ones can look like themselves, only brighter.',
      ],
    },
    {
      heading: 'More Than Just Fashion',
      paragraphs: [
        'Every collection is thoughtfully put together with the details kids love — bows, rosettes, twirl-worthy skirts, shimmer and prints — and fits parents trust. From festive wear to school-day essentials, we make dressing up easy, affordable and fun.',
        'And because kids grow fast, we keep our prices honest and our quality high, so favourite outfits never have to be saved only for special days.',
      ],
    },
    {
      heading: 'Made for Every Little Moment',
      paragraphs: [
        "Whether it's a first birthday, a family wedding, a holiday by the beach or just a Tuesday morning, we design for all of it. Fresh collections are released through the year, so there is always something new to discover for every moment, every style.",
      ],
    },
  ],
};

// ── Frequently Asked Questions ──────────────────────────────────────────────
export const faq = [
  {
    heading: 'General',
    items: [
      {
        q: `What is ${NAME}?`,
        a: `${NAME} is a fashion-forward apparel brand dedicated to offering high-quality, stylish clothing for kids. Our mission is to provide the latest trends and timeless pieces to our customers.`,
      },
    ],
  },
  {
    heading: 'Orders',
    items: [
      {
        q: 'How do I place an order?',
        a: 'To place an order, simply browse our website, select the items you like, choose the appropriate size and click "Add to Cart". Once you are ready, proceed to checkout to complete your purchase.',
      },
      {
        q: 'Can I modify or cancel my order?',
        a: `If you need to modify or cancel your order, please contact our customer service team as soon as possible at ${c.email}. We will do our best to accommodate your request, but please note that orders that have already been shipped cannot be modified or canceled.`,
      },
    ],
  },
  {
    heading: 'Shipping',
    items: [
      {
        q: 'What shipping options do you offer?',
        a: 'We offer the following shipping options:',
        list: ['Standard Shipping: 5–7 working days', 'Express Shipping: 2–3 business days'],
      },
      {
        q: 'Do you ship internationally?',
        a: `Currently, we only ship within India. For international shipping inquiries, please contact us at ${c.email}.`,
      },
    ],
  },
  {
    heading: 'Returns and Exchanges',
    items: [
      {
        q: 'What is your return policy?',
        a: 'You can return items within 7 days of receiving your order. Items must be unused, in original condition, and in the original packaging. Please refer to the',
        link: { label: 'Return Policy', to: '/pages/return-and-exchange-policy' },
        after: 'for more details.',
      },
      {
        q: 'How do I exchange an item for a different size?',
        a: 'If you need to exchange an item for a different size, please',
        link: { label: 'start a return or exchange request', to: '/pages/return' },
        after: `within 7 days of receiving your order, or contact us at ${c.email}. We will provide instructions on how to send back the item and process your exchange.`,
      },
    ],
  },
  {
    heading: 'Payments',
    items: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept the following payment methods:',
        list: ['Credit/Debit Cards (Visa, MasterCard, American Express)', 'Google Pay', 'UPI', 'Cash On Delivery'],
      },
      {
        q: 'Is my payment information secure?',
        a: 'Yes, we use Secure Socket Layer (SSL) technology to encrypt your payment information, ensuring your transactions are safe and secure.',
      },
    ],
  },
  {
    heading: 'Products',
    items: [
      {
        q: 'How do I find my size?',
        a: 'Please refer to our',
        link: { label: 'Size Guide', to: '/pages/size-guide' },
        after: 'for detailed measurements and instructions on how to find your perfect fit.',
      },
    ],
  },
  {
    heading: 'Account',
    items: [
      {
        q: 'Do I need an account to place an order?',
        a: 'No, you can place an order as a guest. However, creating an account allows you to track your orders, save your shipping information, and receive exclusive offers.',
      },
      {
        q: 'How do I create an account?',
        a: 'To create an account, open the',
        link: { label: 'Sign Up page', to: '/account/register' },
        after: 'and fill in the required information.',
      },
    ],
  },
  {
    heading: 'Contact Us',
    items: [
      {
        q: 'How can I contact customer service?',
        a: `You can contact our customer service team via email at ${c.email} or by phone at ${c.phone}. Our customer service hours are Monday–Saturday 10AM–7PM.`,
      },
    ],
  },
];

// ── Policies ────────────────────────────────────────────────────────────────
export const policies = {
  shipping: {
    slug: 'shipping-policy',
    title: 'Shipping Policy',
    intro: `This Shipping Policy explains how orders from ${NAME} are processed, shipped and delivered within India.`,
    sections: [
      {
        heading: 'Order Processing',
        paragraphs: [
          'All orders are processed within 1–2 business days, Monday to Saturday, excluding public holidays. Orders placed on Sundays or public holidays are processed on the next working day.',
          'Once your order has been dispatched, you will receive a confirmation with tracking details on your registered email address and phone number.',
        ],
      },
      {
        heading: 'Shipping Options & Timelines',
        list: [
          'Standard Shipping: 5–7 working days across India.',
          'Express Shipping: 2–3 business days for most serviceable pin codes.',
        ],
        paragraphs: ['Delivery timelines are estimates and may vary due to weather, courier delays or remote locations.'],
      },
      {
        heading: 'Shipping Charges',
        paragraphs: [
          'Shipping is free on prepaid orders. Cash on Delivery (COD) orders carry an additional handling fee of ₹100. Any shipping charges paid are non-refundable.',
        ],
      },
      {
        heading: 'Where We Ship',
        paragraphs: ['We currently ship to all states and union territories within India. We do not ship internationally at this time.'],
      },
      {
        heading: 'Delivery Attempts',
        paragraphs: [
          'Our courier partners make up to two delivery attempts at the shipping address provided. Please make sure someone is available to receive the package. If both attempts fail, the parcel may be returned to us and re-shipping charges may apply.',
        ],
      },
      {
        heading: 'Returns & Exchange Fee',
        paragraphs: ['A flat fee of ₹100 applies to returns and exchanges (₹200 in total for COD orders, deducted from the refund).'],
        link: { label: 'Read the Return & Exchange Policy', to: '/pages/return-and-exchange-policy' },
      },
      { heading: 'Contact Us', paragraphs: [contactLine] },
    ],
  },

  returns: {
    slug: 'return-and-exchange-policy',
    title: 'Return And Exchange Policy',
    intro: "We want you and your little ones to love what you ordered. If something isn't quite right, here is how returns and exchanges work.",
    sections: [
      {
        heading: 'Return Window',
        paragraphs: [
          'You can request a return or size exchange within 7 days of receiving your order. Items must be unused, unwashed, with original tags attached and in their original packaging.',
          'Only one return or exchange is allowed per order.',
        ],
      },
      {
        heading: 'How to Initiate a Return or Exchange',
        list: [
          'Share your order number and reason for return or exchange with us by email or through our Return page.',
          'Our team will confirm eligibility and arrange a reverse pickup where serviceable.',
          'Once the item is received and inspected, your refund or exchange will be processed.',
        ],
        link: { label: 'Start a return or exchange request', to: '/pages/return' },
      },
      {
        heading: 'Offer Purchases',
        list: [
          'Buy 3 at ₹999: non-returnable.',
          'Black Friday 40% Off and Buy 1 Get 1: size exchanges only; returns are not available.',
          'Buy 2 Get 40% Off: returns and size exchanges are allowed. Refunds for items bought under this offer are issued as a gift card (store credit).',
        ],
      },
      {
        heading: 'Return & Exchange Fee',
        paragraphs: [
          'A flat fee of ₹100 applies to returns and exchanges. For Cash on Delivery orders, ₹200 (₹100 return fee + ₹100 COD handling fee) is deducted from the refund. There are no additional exchange charges.',
        ],
      },
      {
        heading: 'Refunds',
        paragraphs: [
          'Prepaid orders are refunded to the original payment method within 5–7 working days after the returned item passes inspection. COD orders are refunded as a gift card (store credit). Shipping charges are non-refundable.',
        ],
      },
      {
        heading: 'Non-Returnable Items',
        paragraphs: [
          'Innerwear, nightwear, socks, hair accessories and any item marked "final sale" cannot be returned or exchanged for hygiene reasons. Items that are worn, washed, damaged or missing their tags will not be accepted.',
        ],
      },
      {
        heading: 'Exchanges',
        paragraphs: [
          'Size exchanges are subject to stock availability. If your requested size is unavailable, we will offer a refund or store credit as per the original payment method.',
        ],
      },
      { heading: 'Contact Us', paragraphs: [contactLine] },
    ],
  },

  privacy: {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    intro: `This Privacy Policy describes how ${NAME} collects, uses and protects your personal information when you visit or make a purchase from our store.`,
    sections: [
      {
        heading: 'Introduction',
        paragraphs: ['Your privacy matters to us. By using this website, you consent to the practices described in this policy.'],
      },
      {
        heading: 'Information We Collect',
        list: [
          'Personal identification information: name, email address, phone number, shipping and billing address.',
          'Payment information: payment details are processed by our payment partners; we do not store full card numbers.',
          'Technical information: IP address, browser type, device information and cookies.',
          'Usage information: pages viewed, products searched and how you interact with the store.',
        ],
      },
      {
        heading: 'How We Use Your Information',
        list: [
          'To process and fulfil your orders, including shipping and returns.',
          'To communicate with you about your order, offers and updates (with your consent).',
          'To improve our website, products and customer experience.',
          'To prevent fraud and comply with legal obligations.',
        ],
      },
      {
        heading: 'How We Share Your Information',
        paragraphs: [
          'We share information only with service providers who help us run the store — courier partners, payment processors, analytics and marketing tools — and where required by law. We never sell your personal information.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'We use cookies and similar technologies to remember your cart and wishlist, understand how the store is used and improve your experience. You can control cookies through your browser settings.',
        ],
      },
      {
        heading: 'Data Security',
        paragraphs: [
          'We take reasonable technical and organisational measures to protect your information. However, no method of transmission over the internet is completely secure.',
        ],
      },
      {
        heading: 'Your Data Protection Rights',
        list: [
          'Access, correct or delete the personal information we hold about you.',
          'Opt out of marketing communications at any time.',
          'Request a copy of your data or ask us to stop processing it.',
        ],
        paragraphs: [`To exercise these rights, email us at ${c.email}.`],
      },
      { heading: 'Contact Us', paragraphs: [contactLine] },
    ],
  },

  terms: {
    slug: 'terms-and-conditions',
    title: 'Terms And Conditions',
    intro: 'By accessing or using this website and placing an order, you agree to the following terms and conditions. Please read them carefully.',
    sections: [
      {
        heading: '1. General Information',
        paragraphs: [
          `This website is operated by ${c.companyName}. Throughout the site, the terms "we", "us" and "our" refer to ${NAME}.`,
          'We reserve the right to refuse service to anyone for any reason at any time. You agree not to reproduce, duplicate, copy, sell or exploit any portion of the service without our written permission.',
        ],
      },
      {
        heading: '2. Product Information',
        paragraphs: [
          'We have made every effort to display the colours and details of our products as accurately as possible. We cannot guarantee that your device\'s display will show every colour accurately.',
          'All sizes are approximate body measurements; please refer to our Size Guide. Prices for our products are subject to change without notice.',
        ],
        link: { label: 'View the Size Guide', to: '/pages/size-guide' },
      },
      {
        heading: '3. Orders and Payments',
        paragraphs: [
          'By placing an order you confirm that the information you provide is accurate and complete. We reserve the right to refuse or cancel any order, including in cases of suspected fraud or pricing errors.',
          'All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise. Payment must be received before an order is dispatched, except for Cash on Delivery orders.',
        ],
      },
      {
        heading: '4. Shipping and Delivery',
        paragraphs: [
          'Orders are processed and shipped as described in our Shipping Policy. Delivery estimates are indicative and we are not liable for delays caused by courier partners or events outside our control.',
        ],
        link: { label: 'Read the Shipping Policy', to: '/pages/shipping-policy' },
      },
      {
        heading: '5. Returns and Exchanges',
        paragraphs: [
          'Returns and exchanges are governed by our Return & Exchange Policy. Please read it carefully before placing an order, especially for offer and sale purchases.',
        ],
        link: { label: 'Read the Return & Exchange Policy', to: '/pages/return-and-exchange-policy' },
      },
      {
        heading: '6. Intellectual Property',
        paragraphs: [
          'All content on this website — including text, graphics, logos, photographs and software — is our property or that of our licensors and is protected by applicable intellectual property laws. You may not use it without our prior written consent.',
        ],
      },
      {
        heading: '7. Privacy Policy',
        paragraphs: ['Your submission of personal information through the store is governed by our Privacy Policy.'],
        link: { label: 'Read the Privacy Policy', to: '/pages/privacy-policy' },
      },
      {
        heading: '8. Limitation of Liability',
        paragraphs: [
          'To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special or consequential damages arising from your use of the website or any products purchased through it.',
        ],
      },
      {
        heading: '9. Governing Law',
        paragraphs: [
          'These terms and conditions are governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts at Mumbai, Maharashtra.',
        ],
      },
      {
        heading: '10. Amendments',
        paragraphs: [
          'We may update these terms from time to time by posting changes on this page. Your continued use of the website after any changes constitutes acceptance of those changes.',
        ],
      },
      { heading: '11. Contact Us', paragraphs: [contactLine] },
    ],
  },
};

// ── Size Guide (body measurements) ──────────────────────────────────────────
const rows = (chestStart) =>
  [
    ['2-3 Years', 85, 95],
    ['3-4 Years', 95, 102],
    ['4-5 Years', 102, 109],
    ['5-6 Years', 109, 116],
    ['6-7 Years', 116, 122],
    ['7-8 Years', 122, 128],
    ['8-9 Years', 128, 134],
    ['9-10 Years', 134, 140],
    ['10-11 Years', 140, 146],
    ['11-12 Years', 146, 152],
  ].map(([age, hMin, hMax], i) => {
    const chest = chestStart + i * 1.5;
    const waist = chestStart - 2.5 + i * 1.4;
    return {
      age,
      chest: `${chest.toFixed(0)}–${(chest + 1.0).toFixed(0)}`,
      waist: `${waist.toFixed(0)}–${(waist + 1.0).toFixed(0)}`,
      height: `${hMin}–${hMax} cm`,
    };
  });

export const sizeGuide = {
  intro: 'Find the perfect fit for your little one. Use the chart below to match age group with body measurements, then pick the size closest to your child.',
  note: 'All measurements are body measurements in inches (height in centimetres). Allow a 1–2 cm tolerance. If your child is between sizes, we recommend sizing up.',
  columns: ['Size (Age Group)', 'Chest (in)', 'Waist (in)', 'Height'],
  girls: rows(21),
  boys: rows(22),
};

// ── Blogs (placeholder listing — no articles published yet) ─────────────────
export const blogs = {
  intro: 'Style notes, sizing tips and little celebrations from the world of kids fashion. Our journal is on its way.',
  posts: [
    {
      title: '5 Ways to Style One Party Dress',
      tag: 'Styling',
      date: 'Coming soon',
      excerpt: 'From birthday parties to family dinners — how to get more wear out of one special dress with layers and accessories.',
      image: '/images/collections/trends/sparkle-and-shine.jpg',
    },
    {
      title: 'A Parent’s Guide to Buying the Right Size',
      tag: 'Size Guide',
      date: 'Coming soon',
      excerpt: 'Our simple checklist for measuring at home, picking between sizes and knowing when to size up.',
      image: '/images/categories/girls/whole-look.jpg',
    },
    {
      title: 'Building a Capsule Wardrobe for Kids',
      tag: 'Wardrobe',
      date: 'Coming soon',
      excerpt: 'Mix-and-match pieces that take the morning rush out of getting dressed — for boys and girls.',
      image: '/images/categories/boys/cord-sets.jpg',
    },
  ],
};

// ── Demo return portal options ──────────────────────────────────────────────
export const returnReasons = [
  'Size too small',
  'Size too large',
  'Item damaged or defective',
  'Received the wrong item',
  'Changed my mind',
  'Other',
];
