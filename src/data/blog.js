// Blog articles, newest first. Only add figures here that you can show a source for.
export const blogPosts = [
  {
    slug: 'how-group-shopping-works',
    title: 'How group shopping works',
    date: 'December 2026',
    excerpt: 'Shoppers pay ₹1 to hold a price, then bring friends to unlock it. Here is what happens on both sides of the deal.',
    relatedSolution: 'group-shopping',
    sections: [
      { heading: 'Why a normal discount often doesn’t pay', body: 'An advertisement for a single item can cost more than the profit on it, and so can sending one order across town. Group shopping turns that around. Instead of paying for the advertisement, you give the saving to customers who bring others with them.' },
      { heading: 'What the shopper sees', body: 'They find a product at a group price and pay ₹1 to hold a place. A counter shows how many people have joined and how much time is left, with a WhatsApp button to share the deal. When the group is full, everyone pays the balance. If it doesn’t fill, the ₹1 goes back to their wallet.' },
      { heading: 'What it changes for the shop', body: 'You know how many you have sold before you buy or pack. Orders often come from the same street or building, so one rider can deliver many of them in a single trip.' },
    ],
  },
  {
    slug: 'tally-prime-ecommerce-sync',
    title: 'Linking your online store to Tally',
    date: 'December 2026',
    excerpt: 'If someone in your shop types online orders into Tally every evening, this is how to stop.',
    relatedSolution: 'integrations',
    sections: [
      { heading: 'The problem starts when sales go up', body: 'A few online orders a day are easy to copy by hand. As they grow, someone spends the evening typing names, product codes and GST. Meanwhile, items sold at the counter still show as available online.' },
      { heading: 'How the link works', body: 'When a customer pays, the store sends the order to your billing software, which makes the bill with the right GST. It works with TallyPrime on an ordinary shop computer, and with Zoho Books, Marg and Busy.' },
      { heading: 'If you have more than one branch', body: 'Each branch keeps its own stock in the billing software, and the website shows customers what their nearest branch has.' },
    ],
  },
  {
    slug: 'whatsapp-payment-gateway-india',
    title: 'Taking orders with WhatsApp and UPI',
    date: 'November 2026',
    excerpt: 'Your customers already use both every day. Here is how to put them to work in your store.',
    relatedSolution: 'ecommerce',
    sections: [
      { heading: 'Make paying short', body: 'Every extra form gives a shopper a reason to leave. With UPI, they tap once, their payment app opens with the amount filled in, and they come back to a confirmed order. There is no card number to type.' },
      { heading: 'Let WhatsApp answer the usual question', body: '“Where is my order?” is the call most shops get. A message when the order is accepted, another when it leaves and a link to follow the rider answer it before anyone has to ask.' },
    ],
  },
  {
    slug: 'seo-performance-local-business',
    title: 'Helping local customers find you on Google',
    date: 'November 2026',
    excerpt: 'Speed, clear pages and correct details do more for a local business than any trick.',
    relatedSolution: 'website-development',
    sections: [
      { heading: 'Start with speed', body: 'Many people will open your website on a phone, on mobile data. If it takes too long, they go back and tap the next result. Small pictures and simple pages make the biggest difference.' },
      { heading: 'Say what you do and where', body: 'Give each page a plain title, such as “Silk sarees in Thrissur”. Keep your name, address and phone number exactly the same on your website and your Google listing.' },
      { heading: 'Keep it fresh', body: 'A new offer, a changed timing or a short article gives people a reason to come back, and shows that the business is open and active.' },
    ],
  },
]

export const getBlogPostBySlug = (slug) => blogPosts.find((p) => p.slug === slug)
