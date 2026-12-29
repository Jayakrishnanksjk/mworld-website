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
  { icon: 'brush', title: 'A design made for your brand', text: 'Your colours, your logo and your photos.' },
  { icon: 'screen', title: 'Works on every phone', text: 'Easy to read and tap, with your number one touch away.' },
  { icon: 'search', title: 'Set up for Google', text: 'Built so search engines can find and understand your pages.' },
  { icon: 'server', title: 'Free hosting', text: 'We put your website online and keep it there.' },
  { icon: 'pen', title: 'A blog', text: 'Share news, offers and updates whenever you like.' },
  { icon: 'qr', title: 'Your own QR code, free', text: 'Put it on your counter, bills and cards. One scan opens your website.' },
  { icon: 'chat', title: 'Ongoing support', text: 'Message us when something needs fixing or changing.' },
]

export const steps = [
  { title: 'Tell us about your business', text: 'Send a WhatsApp message with what you do and what you want customers to see.' },
  { title: 'We design it', text: 'You send your logo, photos and prices. We put the pages together.' },
  { title: 'You check it', text: 'Open it on your own phone and tell us what to change.' },
  { title: 'It goes live', text: 'We put it online and send you the QR code to share.' },
]

// The three price cards. The first one has a fixed price, the others are quoted.
export const packages = [
  {
    title: 'Business website',
    text: 'For shops, hotels, restaurants and services.',
    points: ['A design made for your brand', 'Set up for Google, with a blog', 'Call and WhatsApp buttons', 'Free hosting and your own QR code'],
  },
  {
    title: 'Online store',
    text: 'For supermarkets, clothing, jewellery and wholesale.',
    points: ['Products, offers and loyalty points', 'UPI and card payments', 'Order alerts on WhatsApp', 'Linked to Tally or your billing software'],
    slug: 'ecommerce',
    topic: 'Online store',
  },
  {
    title: 'Mobile app',
    text: 'For brands that want a place on the home screen.',
    points: ['Android and iPhone', 'Group shopping', 'Several shops in one app', 'An app for your delivery team'],
    slug: 'app-development',
    topic: 'Mobile app',
  },
]

export const questions = [
  {
    q: 'How much does a website cost?',
    a: `Business websites start from ${price}, plus GST.${offer ? ` This is our year-end price, until ${offer.lastDay}. The regular price is ${regularPrice}.` : ''} If you need more, such as an online store, we tell you the price before we start.`,
  },
  { q: 'How long does it take?', a: `A business website is ready in ${readyIn} once we have your logo, photos and details. Bigger websites and apps take longer, and we give you a date with the quote.` },
  { q: 'What do I need to send you?', a: 'Your logo, a few good photos, your address and phone number, and a list of what you sell or do. If something is missing, message us and we’ll work out what to use.' },
  { q: 'Is hosting included?', a: 'Yes, hosting is free with the business website. Ask us for the full terms before you order.' },
  { q: 'Will people find me on Google?', a: 'We set up your pages so Google can read and list them. Where you appear depends on your area and your competition, so nobody can promise you the first place.' },
  { q: 'Can you link my website to Tally or my billing software?', a: 'Yes, with TallyPrime, Zoho Books, Marg, Busy and many other systems. Online orders become bills by themselves, and your stock stays correct.' },
  { q: 'How do customers pay online?', a: 'By UPI, card or net banking, through a payment company such as Razorpay, Cashfree or PhonePe. The money goes to your account.' },
  { q: 'Can you build an app too?', a: 'Yes, for Android and iPhone. Every app is different, so tell us what it should do and we’ll send a price and a plan.' },
]

// The ones people ask before they get in touch, for the home page.
export const homeQuestions = [questions[0], questions[1], questions[2], questions[5], questions[7]]
