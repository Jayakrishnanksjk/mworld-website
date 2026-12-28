// The website price and the offer on it. Change them here and the bar at the
// top, the opening screen, the price card and the questions all follow.
const REGULAR = 8999
const OFFER = { price: 4999, name: 'Year-end offer', lastDay: '31 December', ends: '2026-12-31T23:59:59+05:30' }

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
const msLeft = new Date(OFFER.ends) - Date.now()

/** Once the last day has passed, the site shows the regular price by itself. */
export const offer = msLeft > 0 ? { ...OFFER, daysLeft: Math.ceil(msLeft / 86400000) } : null
export const price = rupees(offer ? offer.price : REGULAR)
export const regularPrice = rupees(REGULAR)
export const readyIn = '7 days'

export const included = [
  { icon: 'clock', title: `Ready in ${readyIn}`, text: 'From the day we have your logo, photos and details.' },
  { icon: 'brush', title: 'Custom brand design', text: 'Your colours, your logo, modern illustrations and clean typography.' },
  { icon: 'screen', title: 'Responsive on every device', text: 'Tuned for Android, iPhone, tablets and desktops with 95+ speed.' },
  { icon: 'search', title: 'Technical SEO enabled', text: 'Structured schema, fast Core Web Vitals and Google Search Console setup.' },
  { icon: 'card', title: 'Payment & WhatsApp ready', text: 'UPI / Razorpay payment links and one-tap WhatsApp enquiry flows.' },
  { icon: 'pen', title: 'Built-in blog & offers', text: 'Publish articles, news and festival discounts anytime you like.' },
  { icon: 'server', title: 'Free hosting & SSL', text: 'Fast, secure HTTPS hosting with your free counter QR code included.' },
  { icon: 'chat', title: 'Ongoing Kerala support', text: 'Direct WhatsApp support whenever you need an update or new feature.' },
]

export const packages = [
  {
    id: 'business-website',
    name: 'Business Website',
    badge: offer ? offer.name : 'Most popular',
    price,
    regular: offer ? regularPrice : null,
    sub: `plus GST · Ready in ${readyIn}`,
    featured: true,
    summary: 'For local businesses, showrooms, hotels, restaurants, and service brands.',
    points: [
      'Multi-page responsive website (95+ speed)',
      'Technical SEO & built-in blog',
      'WhatsApp chat & lead form integration',
      'Free hosting, SSL & storefront QR code',
      'UPI / Payment gateway link support',
    ],
    cta: 'Get this website',
    quoteTopic: 'Business website',
  },
  {
    id: 'ecommerce-store',
    name: 'E-Commerce & Billing',
    badge: 'Online Store',
    price: 'Custom',
    regular: null,
    sub: 'Tailored to your catalog & integrations',
    featured: false,
    summary: 'For supermarkets, apparel, jewellery, and retailers selling online 24/7.',
    points: [
      'Full online store + admin dashboard',
      'Razorpay / Cashfree / PhonePe UPI gateway',
      'WhatsApp Business order alerts & invoices',
      'TallyPrime / Zoho / POS stock & GST sync',
      'Coupons, loyalty points & product SEO',
    ],
    cta: 'Plan your store',
    quoteTopic: 'E-commerce store',
  },
  {
    id: 'commerce-suite',
    name: 'Apps & Unique Suite',
    badge: 'Scale & Marketplace',
    price: 'Custom',
    regular: null,
    sub: 'Android, iOS, Group Shopping & Fleet',
    featured: false,
    summary: 'For high-growth brands launching mobile apps, multi-shop marketplaces, or group deals.',
    points: [
      'Android & iOS Customer Mobile App',
      'Group Shopping Engine (viral social deals)',
      'Multi-Shop / Multi-Vendor panels & split payouts',
      'Dedicated Delivery Partner App with live GPS',
      'Custom REST APIs, ERP & TallyPrime automation',
    ],
    cta: 'Book architecture call',
    quoteTopic: 'Group shopping / Multi-shop',
  },
]

export const steps = [
  { title: 'Tell us your goal', text: 'Message us on WhatsApp or request a quote with your business model and integrations.' },
  { title: 'We design & architect', text: 'You preview clickable screens and flows — from storefront to payments, WhatsApp & billing sync.' },
  { title: 'You test on your phone', text: 'Try the real website or app on your own device and tell us what to fine-tune.' },
  { title: 'Launch & scale', text: 'We deploy with SEO, analytics, payment gateways, and ongoing engineering support.' },
]

export const questions = [
  {
    q: 'How much does a website or e-commerce store cost?',
    a: `Business websites start from ${price}, plus GST.${offer ? ` This is our year-end price until ${offer.lastDay} (regular price ${regularPrice}).` : ''} E-commerce stores, mobile apps, Group Shopping, Multi-Shop, and billing/API integrations are quoted transparently up front based on scope.`,
  },
  {
    q: 'How does the Group Shopping feature work?',
    a: 'Inspired by Labm (Laabham), shoppers pay just ₹1 to lock a wholesale group price, watch the live group counter fill up, and share the deal on WhatsApp. When the group fills in time, they pay the balance and get doorstep delivery. If it expires unfilled, their ₹1 is automatically refunded to their in-app wallet.',
  },
  {
    q: 'Can you integrate seamlessly with TallyPrime or my existing billing software?',
    a: 'Yes! We build two-way sync connectors for TallyPrime, Zoho Books, Marg ERP, Busy, and custom POS systems. Online orders automatically create GST-ready sales vouchers in Tally, and counter sales keep your online stock updated.',
  },
  {
    q: 'Which payment gateways and WhatsApp features are supported?',
    a: 'We integrate Razorpay, Cashfree, PhonePe PG, PayU, and Stripe (UPI, cards, wallets, split payouts). For WhatsApp, we support both click-to-chat carts and official WhatsApp Business API for automated order alerts, tracking links, and invoice PDFs.',
  },
  {
    q: 'Do you build Multi-Shop marketplaces and a Delivery Partner App?',
    a: 'Yes. We offer a complete Multi-Shop platform with individual vendor/branch panels and split settlements, plus a dedicated Delivery Partner App with live GPS tracking, route guidance, OTP/photo Proof of Delivery, and COD ledgers.',
  },
  {
    q: 'Are your websites SEO-enabled, mobile-responsive, and fast?',
    a: 'Every project is built mobile-first with 95+ performance targets, clean semantic HTML, structured schema, Open Graph previews, XML sitemaps, and a built-in blog so Google can index and rank your pages effectively.',
  },
]
