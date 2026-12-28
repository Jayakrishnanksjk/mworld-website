// Contact details and page text.
export const site = {
  phone: '+91 95261 51000',
  // Country code first, digits only.
  whatsapp: '919526151000',
  whatsappShown: '+91 95261 51000',
  email: 'care@dms.family',
  // Where the quote form sends requests: a URL that accepts a JSON POST.
  // While this is empty, the form opens the visitor's email app instead.
  quoteEndpoint: '',
  company: 'DMSG Private Limited',
  parent: { text: 'A DMS company', href: 'https://dms.family/' },
  address: '3/773-E Door A-1, Pipeline Junction, Thrikkakara, Ernakulam, Kerala 682021, India',
  gstin: '32AAKCD0150D1ZD',
  hours: 'Mon – Sat, 9:00 AM – 6:00 PM IST',
}

/** Opens a WhatsApp chat with the message already typed. */
export const whatsappLink = (message = 'Hi 1000X, I’d like to talk about a website, app, or commerce platform.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const telLink = `tel:${site.phone.replace(/\s/g, '')}`

export const services = {
  website: {
    name: 'Websites',
    text: 'SEO-enabled company sites, blogs, and online stores that load fast, convert on WhatsApp, and look right on every screen.',
  },
  app: {
    name: 'Mobile apps',
    text: 'Android, iPhone, Group Shopping, Multi-Shop, and Delivery Partner apps — wired into your payments and billing systems.',
  },
}

export const projectTypes = [
  'Business website',
  'E-commerce store',
  'Mobile app (Android & iOS)',
  'Group shopping / Multi-shop',
  'Delivery partner app',
  'Billing & API integrations',
]

export const featureAddons = [
  'Payment Gateway (UPI / Razorpay)',
  'WhatsApp Business Integration',
  'Billing & Accounting Sync (Tally / POS)',
  'Group Shopping Engine',
  'Multi-Shop / Multi-Branch',
  'Delivery Partner App',
  'SEO & Built-in Blog',
  'Custom API Integration',
]
