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
  hours: 'Monday to Saturday, 9 am to 6 pm',
}

/** Opens a WhatsApp chat with the message already typed. */
export const whatsappLink = (message = 'Hi 1000X, I’d like to talk about a website or app.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const telLink = `tel:${site.phone.replace(/\s/g, '')}`

export const services = {
  website: {
    name: 'Websites',
    text: 'Company sites, landing pages and online stores that load fast and look right on every screen.',
  },
  app: {
    name: 'Mobile apps',
    text: 'Android and iPhone apps your customers keep on their home screen, from first sketch to the app store.',
  },
}

export const projectTypes = [
  'Business website',
  'Online store',
  'Mobile app',
  'Group shopping',
  'Several shops, one app',
  'Delivery app',
  'Billing and payments',
]

// Offered in the quote form for anything bigger than a business website.
export const featureAddons = [
  'Online payments',
  'WhatsApp messages',
  'Tally or billing software',
  'Group shopping',
  'Several shops or branches',
  'Delivery app',
  'Blog',
]
