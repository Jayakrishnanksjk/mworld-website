import grabzoSplash from '../assets/work/grabzo-splash.jpg'
import grabzoHome from '../assets/work/grabzo-home.jpg'
import grabzoVegetables from '../assets/work/grabzo-vegetables.jpg'
import grabzoCategories from '../assets/work/grabzo-categories.jpg'
import grabzoProduct from '../assets/work/grabzo-product.jpg'
import noolWeb from '../assets/work/nool-web.jpg'
import noolPhone from '../assets/work/nool-phone.jpg'
import vendEatsWeb from '../assets/work/vendeats-web.jpg'
import vendEatsHome from '../assets/work/vendeats-home.jpg'
import vendEatsMachines from '../assets/work/vendeats-machines.jpg'
import vendEatsCoffee from '../assets/work/vendeats-coffee.jpg'
import htlAirconWeb from '../assets/work/htlaircon-web.jpg'
import htlAirconHome from '../assets/work/htlaircon-home.jpg'
import matherWeb from '../assets/work/mather-web.jpg'
import matherHome from '../assets/work/mather-home.jpg'
import matherPieces from '../assets/work/mather-pieces.jpg'
import matherRing from '../assets/work/mather-ring.jpg'
import transAsiaWeb from '../assets/work/transasia-web.jpg'
import transAsiaHome from '../assets/work/transasia-home.jpg'
import transAsiaServices from '../assets/work/transasia-services.jpg'
import transAsiaRoute from '../assets/work/transasia-route.jpg'
import regentWeb from '../assets/work/regent-web.jpg'
import regentHome from '../assets/work/regent-home.jpg'
import regentRooms from '../assets/work/regent-rooms.jpg'
import regentRestaurant from '../assets/work/regent-restaurant.jpg'
import rsBrothersWeb from '../assets/work/rsbrothers-web.jpg'
import rsBrothersHome from '../assets/work/rsbrothers-home.jpg'
import rsBrothersMenswear from '../assets/work/rsbrothers-menswear.jpg'
import rsBrothersGold from '../assets/work/rsbrothers-gold.jpg'
import supremeWeb from '../assets/work/supreme-web.jpg'
import supremeHome from '../assets/work/supreme-home.jpg'
import supremeShelf from '../assets/work/supreme-shelf.jpg'
import supremeAisles from '../assets/work/supreme-aisles.jpg'
import alSajWeb from '../assets/work/alsaj-web.jpg'
import alSajHome from '../assets/work/alsaj-home.jpg'
import alSajRiver from '../assets/work/alsaj-river.jpg'
import alSajMenu from '../assets/work/alsaj-menu.jpg'
import parkWeb from '../assets/work/park-web.jpg'
import parkHome from '../assets/work/park-home.jpg'
import parkDishes from '../assets/work/park-dishes.jpg'
import parkVisit from '../assets/work/park-visit.jpg'

export const projects = [
  {
    slug: 'grabzo',
    name: 'Grabzo',
    category: 'Mobile App & E-Commerce',
    industry: 'Grocery & Quick Commerce',
    text: 'A grocery app for fruit, vegetables and everyday essentials, with offers, points and quick checkout.',
    made: 'Mobile app',
    challenge: 'Local shoppers needed a fast, zero-clutter mobile experience to order fresh produce with daily offers and loyalty points.',
    solution: 'Built a crisp mobile shopping app with visual category browsing, weight/pack selectors, loyalty wallet, and streamlined UPI/COD checkout.',
    features: ['Android & iOS App', 'Loyalty Points & Offers', 'Quick UPI Checkout', 'Live Order Status'],
    headline: { phrase: 'grocery store', colour: '#63BF6B' },
    colour: '#2F6E38',
    ink: '#FFFFFF',
    phones: [
      { src: grabzoSplash, alt: 'Grabzo app opening screen' },
      { src: grabzoHome, alt: 'Grabzo app: home, with offers and popular products' },
      { src: grabzoVegetables, alt: 'Grabzo app: vegetables with sizes and prices' },
    ],
    sides: [
      { src: grabzoCategories, alt: 'Grabzo app: all categories' },
      { src: grabzoProduct, alt: 'Grabzo app: a product page' },
    ],
  },
  {
    slug: 'nool',
    name: 'Nool',
    category: 'Mobile App & Website',
    industry: 'Transport & Fleet Operations',
    text: 'Bus owners see every trip, ticket and rupee from their phone, while conductors sell tickets on board.',
    made: 'Mobile app and website',
    challenge: 'Bus fleet operators relied on end-of-day paper slips and manual accounting to track collections, diesel expenses, and profit.',
    solution: 'Engineered a real-time ticketing and owner analytics platform pairing an on-board mobile app with an instant web dashboard.',
    features: ['Live Collection Dashboard', 'On-Board Ticketing App', 'Expense & Profit Ledger', 'Cloud API Sync'],
    link: { label: 'Visit noolweb.com', href: 'https://noolweb.com/' },
    headline: { phrase: 'bus fleet', colour: '#F2C230' },
    colour: '#F2C230',
    ink: '#1D1B1B',
    web: { src: noolWeb, alt: 'Nool website home page' },
    phones: [{ src: noolPhone, alt: 'Nool on a phone, with the day’s collection, expense and profit' }],
  },
  {
    slug: 'vendeats',
    name: 'VendEats',
    category: 'Website',
    industry: 'B2B Office Vending',
    text: 'Vending and coffee machines for offices in Kochi and Trivandrum. Companies compare the models, then book a free visit or start a WhatsApp chat.',
    made: 'Website',
    challenge: 'Office managers needed to compare vending and bean-to-cup coffee machines quickly and request site visits without friction.',
    solution: 'Designed a fast, SEO-ready product showcase with side-by-side machine specs and one-tap WhatsApp demo booking.',
    features: ['Technical Local SEO', 'WhatsApp Demo Booking', 'Responsive Product Catalog', 'Sub-second Load Speed'],
    link: { label: 'Visit vendeats.in', href: 'https://vendeats.in/' },
    headline: { phrase: 'vending fleet', colour: '#231F20' },
    colour: '#231F20',
    ink: '#FFFFFF',
    web: { src: vendEatsWeb, alt: 'VendEats website home page' },
    phones: [
      { src: vendEatsHome, alt: 'VendEats home page on a phone' },
      { src: vendEatsMachines, alt: 'VendEats vending machines on a phone' },
      { src: vendEatsCoffee, alt: 'VendEats coffee machines on a phone' },
    ],
  },
  {
    slug: 'htl-aircon',
    name: 'HTL Aircon',
    category: 'Website',
    industry: 'HVAC, MEP & Cleanroom Engineering',
    text: 'An engineering-led HVAC, Integrated MEP, Cleanrooms, and Data Center cooling specialist serving enterprise projects across India.',
    made: 'Website',
    challenge: 'Showcase pan-India mission-critical HVAC, cleanroom, and data center capabilities with fast B2B enquiry conversion.',
    solution: 'Built a modern, high-speed corporate website organizing HVAC/VRV systems, MEP, cleanrooms, and sector expertise with crisp responsive layouts.',
    features: ['Enterprise B2B Architecture', 'Sector & Service Showcase', 'Technical SEO & Performance', 'Responsive Mobile Experience'],
    link: { label: 'Visit htlaircon.com', href: 'https://www.htlaircon.com/' },
    headline: { phrase: 'MEP engineering', colour: '#F41D35' },
    colour: '#16181D',
    ink: '#FFFFFF',
    web: { src: htlAirconWeb, alt: 'HTL Aircon website home page' },
    phones: [
      { src: htlAirconHome, alt: 'HTL Aircon mobile website home page' },
    ],
  },
  {
    slug: 'mather-jewellers',
    name: 'Mather Jewellers',
    tab: 'Mather',
    category: 'Design Concept',
    industry: 'Fine Jewellery',
    text: 'A jewellery house with Kerala’s classic designs. Couples can see their names engraved on a ring before they visit.',
    made: 'Website design concept',
    challenge: 'Bring Kerala’s heritage gold craft online with an interactive touchpoint that drives showroom appointments.',
    solution: 'Created an editorial jewellery storefront with an interactive live ring-engraving previewer and showroom booking.',
    features: ['Interactive Ring Engraving', 'Heritage Editorial UI', 'Mobile-First Lookbook', 'Showroom Enquiry Flow'],
    link: { label: 'View the design', href: '/concepts/mather-jewellers/index.html' },
    headline: { phrase: 'jewellery store', colour: '#E2B65E' },
    colour: '#5A1226',
    ink: '#FBF0DC',
    web: { src: matherWeb, alt: 'Mather Jewellers home page with a gold palakka mala on kasavu cloth' },
    phones: [
      { src: matherHome, alt: 'Mather Jewellers home page on a phone' },
      { src: matherPieces, alt: 'A pair of jhimikki earrings on the Mather Jewellers page' },
      { src: matherRing, alt: 'Names previewed as an engraving on a gold ring' },
    ],
  },
  {
    slug: 'trans-asia-group',
    name: 'Trans Asia Group',
    tab: 'Trans Asia',
    category: 'Design Concept',
    industry: 'Maritime & Logistics',
    text: 'A shipping company moving cargo since 1992. Customers pick two ports and watch the sea route draw itself on the map.',
    made: 'Website design concept',
    challenge: 'Present three decades of maritime logistics clearly while letting cargo clients explore port connectivity interactively.',
    solution: 'Crafted an interactive port-to-port sea route visualizer paired with clean B2B service pages and enquiry flows.',
    features: ['Interactive Port Route Map', 'Enterprise B2B Architecture', 'High-Performance Visuals', 'Multi-Service Navigation'],
    link: { label: 'View the design', href: '/concepts/trans-asia-group/index.html' },
    headline: { phrase: 'shipping line', colour: '#38B6C4' },
    colour: '#075B78',
    ink: '#FFFFFF',
    web: { src: transAsiaWeb, alt: 'Trans Asia Group home page with a container ship at sea, seen from above' },
    phones: [
      { src: transAsiaHome, alt: 'Trans Asia Group home page on a phone' },
      { src: transAsiaRoute, alt: 'A sea route from Cochin drawn on a map' },
      { src: transAsiaServices, alt: 'Trans Asia Group services, pictured from above' },
    ],
  },
  {
    slug: 'aryaas-regent',
    name: 'Aryaas Regent',
    category: 'Design Concept',
    industry: 'Hospitality & Banquets',
    text: 'A hotel with a vegetarian restaurant downstairs. Guests compare rooms and rates, then send an enquiry for the banquet hall.',
    made: 'Website design concept',
    challenge: 'Convert mobile travellers and event planners directly without losing commission to third-party hotel aggregators.',
    solution: 'Built a warm, photography-led hospitality experience with room rate comparisons, dining highlights, and direct banquet enquiry.',
    features: ['Direct Room & Banquet Enquiries', 'Restaurant Menu Showcase', 'Local SEO Ready', 'Fast Mobile Experience'],
    link: { label: 'View the design', href: '/concepts/aryaas-regent/index.html' },
    colour: '#4F7566',
    ink: '#FFFFFF',
    web: { src: regentWeb, alt: 'Aryaas Regent home page with the hotel lit up at dusk' },
    phones: [
      { src: regentHome, alt: 'Aryaas Regent home page on a phone' },
      { src: regentRooms, alt: 'Aryaas Regent rooms on a phone' },
      { src: regentRestaurant, alt: 'Aryaas Regent restaurant on a phone' },
    ],
  },
  {
    slug: 'rs-brothers',
    name: 'RS Brothers',
    category: 'Design Concept',
    industry: 'Apparel & Retail Chain',
    text: 'A clothing chain with showrooms across Telangana and Andhra Pradesh. Shoppers pick a silk saree by its colour and the page changes to match.',
    made: 'Website design concept',
    challenge: 'Showcase a multi-city textile & gold retail chain with an engaging, tactile online browsing experience.',
    solution: 'Designed a dynamic colour-reactive silk saree showcase with multi-branch store locators and live gold/silver rate cards.',
    features: ['Dynamic Colour-Matched UI', 'Multi-Branch Store Locator', 'Live Gold & Silver Rates', 'Responsive Catalog'],
    link: { label: 'View the design', href: '/concepts/rs-brothers/index.html' },
    colour: '#C4121A',
    ink: '#FFFFFF',
    web: { src: rsBrothersWeb, alt: 'RS Brothers home page with six silk sarees side by side' },
    phones: [
      { src: rsBrothersHome, alt: 'RS Brothers home page on a phone' },
      { src: rsBrothersMenswear, alt: 'RS Brothers menswear on a phone' },
      { src: rsBrothersGold, alt: 'Gold and silver rates on the RS Brothers page' },
    ],
  },
  {
    slug: 'supreme-plaza',
    name: 'Supreme Plaza',
    tab: 'Supreme',
    category: 'Design Concept',
    industry: 'Supermarket & WhatsApp Commerce',
    text: 'A supermarket in Kundara. Shoppers tap photos of groceries to make a list, then send it to the shop on WhatsApp.',
    made: 'Website design concept',
    challenge: 'Enable everyday town shoppers to order groceries online without downloading a heavy app or remembering passwords.',
    solution: 'Built a tap-to-basket visual grocery shelf that compiles the shopper’s list and sends it straight to the store on WhatsApp.',
    features: ['Visual Tap-to-Cart Shelves', 'Instant WhatsApp Order List', 'Department Discovery', 'Zero-Login Checkout'],
    link: { label: 'View the design', href: '/concepts/supreme-plaza/index.html' },
    colour: '#00AEEF',
    ink: '#08263D',
    web: { src: supremeWeb, alt: 'Supreme Plaza home page with shelves of fresh vegetables' },
    phones: [
      { src: supremeHome, alt: 'Supreme Plaza home page on a phone' },
      { src: supremeShelf, alt: 'Grocery photos to tap on the Supreme Plaza page' },
      { src: supremeAisles, alt: 'Supreme Plaza departments on a phone' },
    ],
  },
  {
    slug: 'al-saj-kitchen',
    name: 'Al Saj Kitchen',
    tab: 'Al Saj',
    category: 'Design Concept',
    industry: 'Restaurants & Culinary',
    text: 'A restaurant on the Periyar in Aluva, serving chatti choru. Visitors tap to see what goes in the pot and browse the full menu.',
    made: 'Website design concept',
    challenge: 'Capture the riverside ambience and signature Kerala chatti choru experience on mobile screens.',
    solution: 'Created an interactive ingredient explorer, custom riverside illustration, and instant mobile menu with map directions.',
    features: ['Interactive Dish Explorer', 'Custom Illustrated Art', 'Mobile Menu & Directions', 'Fast Load Performance'],
    link: { label: 'View the design', href: '/concepts/al-saj-kitchen/index.html' },
    colour: '#F5B82E',
    ink: '#1F1512',
    web: { src: alSajWeb, alt: 'Al Saj Kitchen home page with a clay pot of chatti choru' },
    phones: [
      { src: alSajHome, alt: 'Al Saj Kitchen home page on a phone' },
      { src: alSajRiver, alt: 'A drawing of the Periyar at sunset' },
      { src: alSajMenu, alt: 'Al Saj Kitchen menu on a phone' },
    ],
  },
  {
    slug: 'aryaas-park',
    name: 'Aryaas Park',
    category: 'Design Concept',
    industry: 'Vegetarian Dining',
    text: 'A vegetarian restaurant in Panampilly Nagar, Kochi. Visitors see the menu, the opening hours and how to get there.',
    made: 'Website design concept',
    challenge: 'Give hungry local diners instant access to signature dishes, timings, and Google Maps directions.',
    solution: 'Crafted a crisp, mouth-watering restaurant landing page tuned for local Kochi food searches and instant navigation.',
    features: ['Local SEO for Kochi', 'Signature Dish Gallery', 'One-Tap Maps & Hours', 'Ultra-Light Mobile Page'],
    link: { label: 'View the design', href: '/concepts/aryaas-park/index.html' },
    colour: '#12391F',
    ink: '#FFFFFF',
    web: { src: parkWeb, alt: 'Aryaas Park home page with a photo of a long dosa, sambar and chutneys' },
    phones: [
      { src: parkHome, alt: 'Aryaas Park home page on a phone' },
      { src: parkDishes, alt: 'Aryaas Park favourite dishes on a phone' },
      { src: parkVisit, alt: 'Aryaas Park lunch and dinner section on a phone' },
    ],
  },
]

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug)

// Order of the opening hero banner showcase.
export const headlines = ['VendEats', 'HTL Aircon', 'Nool', 'Grabzo']
  .map((name) => projects.find((p) => p.name === name))
  .filter((p) => p?.headline)
  .map((project) => ({ ...project.headline, project }))
