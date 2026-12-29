// Contact details and page text.
export const site = {
  phone: '+91 95261 51000',
  // Country code first, digits only.
  whatsapp: '919526151000',
  whatsappShown: '+91 95261 51000',
  email: 'care@dms.family',
  // Where the enquiry form sends requests: a URL that accepts a JSON POST.
  // With Web3Forms, use 'https://api.web3forms.com/submit' and put your access
  // key below; every enquiry is then emailed to you. While this is empty, the
  // form opens WhatsApp or the visitor's email app instead.
  quoteEndpoint: '',
  quoteKey: '',
  // Google Analytics 4 measurement ID, such as 'G-XXXXXXXXXX'. Nothing is
  // loaded or tracked while this is empty.
  ga4: 'G-MNZCZVH95Y',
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
  'Custom software',
  'UI/UX design',
  'Group shopping',
  'Several shops, one app',
  'Delivery app',
  'Billing and payments',
]

// Change these to match the projects you want. They only sort enquiries; nobody is turned away.
export const budgets = ['Under ₹25,000', '₹25,000 to ₹1 lakh', '₹1 lakh to ₹5 lakh', 'Over ₹5 lakh', 'Not decided yet']
export const timelines = ['As soon as possible', 'Within a month', 'Within 3 months', 'Just exploring']

/** A project with a real budget and a start date. Counted separately in analytics. */
export const isQualified = (q) => budgets.slice(1, 4).includes(q.budget) && timelines.slice(0, 3).includes(q.timeline)
