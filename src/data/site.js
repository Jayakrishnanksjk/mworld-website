// Contact details and page text.
export const site = {
  phone: '+91 95261 51000',
  // Country code first, digits only. The same WhatsApp line as mStream.
  whatsapp: '919526151500',
  whatsappShown: '+91 95261 51500',
  email: 'care@dms.family',
  // Where the quote form sends requests: a URL that accepts a JSON POST.
  // While this is empty, the form opens the visitor's email app instead.
  quoteEndpoint: '',
  company: 'DMSG Private Limited',
  parent: { text: 'A DMS company', href: 'https://dms.family/' },
  address: 'Thrikkakara, Ernakulam, Kerala',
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

export const projectTypes = ['A website', 'A mobile app', 'Website and app', 'Something else']
