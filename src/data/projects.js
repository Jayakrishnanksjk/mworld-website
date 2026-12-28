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
    text: 'A grocery app for fruit, vegetables and everyday essentials, with offers, points and quick checkout.',
    made: 'Mobile app',
    challenge: 'People wanted to order fresh food from their phone without hunting through menus.',
    solution: 'A shopping app with pictures for every category, pack sizes to choose from, points and a short checkout.',
    features: ['Android app', 'Offers and loyalty points', 'UPI checkout', 'Order status'],
    link: { label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.mstream.grabzo' },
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
    text: 'Bus owners see every trip, ticket and rupee from their phone, while conductors sell tickets on board.',
    made: 'Mobile app and website',
    challenge: 'Bus owners waited for paper slips at the end of the day to know what they had earned.',
    solution: 'A ticket app for conductors on the bus, and a live view of collection, expense and profit for owners.',
    features: ['Live collection', 'Tickets on board', 'Expenses and profit', 'Website'],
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
    text: 'Vending and coffee machines for offices in Kochi and Trivandrum. Companies compare the models, then book a free visit or start a WhatsApp chat.',
    made: 'Website',
    challenge: 'Office managers had to compare vending and coffee machines before asking for a visit.',
    solution: 'A website that sets the machines side by side, with a WhatsApp button to book a visit.',
    features: ['Machine comparison', 'WhatsApp booking', 'Free visit request', 'Made for phones'],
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
    text: 'An engineering company that cools buildings, cleanrooms and data centres across India. Clients find their industry, then send an enquiry.',
    made: 'Website',
    challenge: 'A large engineering company needed one clear place to show what it does across India.',
    solution: 'A company website that sorts its cooling, cleanroom and data centre work by service and by industry.',
    features: ['Services by industry', 'Project enquiries', 'Company profile', 'Made for phones'],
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
    text: 'A jewellery house with Kerala’s classic designs. Couples can see their names engraved on a ring before they visit.',
    made: 'Website design concept',
    challenge: 'Buying a wedding ring starts long before the visit to the shop.',
    solution: 'A design where couples type their names and see them engraved on a ring.',
    features: ['Ring engraving preview', 'Classic Kerala designs', 'Shop enquiry', 'Made for phones'],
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
    text: 'A shipping company moving cargo since 1992. Customers pick two ports and watch the sea route draw itself on the map.',
    made: 'Website design concept',
    challenge: 'Cargo customers want to know which ports are covered before they call.',
    solution: 'A design with a map: pick two ports and the sea route draws itself.',
    features: ['Sea route map', 'Service pages', 'Enquiry form', 'Made for phones'],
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
    text: 'A hotel with a vegetarian restaurant downstairs. Guests compare rooms and rates, then send an enquiry for the banquet hall.',
    made: 'Website design concept',
    challenge: 'Guests and event planners were looking for rooms, food and the hall in one place.',
    solution: 'A design with room rates to compare, the restaurant menu and a banquet enquiry.',
    features: ['Rooms and rates', 'Restaurant menu', 'Banquet enquiry', 'Made for phones'],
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
    text: 'A clothing chain with showrooms across Telangana and Andhra Pradesh. Shoppers pick a silk saree by its colour and the page changes to match.',
    made: 'Website design concept',
    challenge: 'Choosing a silk saree starts with the colour, and most websites start with a list.',
    solution: 'A design where shoppers pick a colour and the whole page changes to match.',
    features: ['Shop by colour', 'Showroom finder', 'Gold and silver section', 'Made for phones'],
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
    text: 'A supermarket in Kundara. Shoppers tap photos of groceries to make a list, then send it to the shop on WhatsApp.',
    made: 'Website design concept',
    challenge: 'Shoppers want to send a grocery list without installing another app.',
    solution: 'A design where they tap photos to make a list, then send it to the shop on WhatsApp.',
    features: ['Tap-to-add list', 'WhatsApp orders', 'Departments', 'No login'],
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
    text: 'A restaurant on the Periyar in Aluva, serving chatti choru. Visitors see the food, browse the full menu with prices and get directions.',
    made: 'Website design concept',
    challenge: 'A riverside restaurant had a story that a menu alone couldn’t tell.',
    solution: 'A design that leads with the food and the river, with a photo for every part of the menu.',
    features: ['Photo menu', 'Open or closed now', 'Prices in rupees', 'Directions'],
    link: { label: 'View the design', href: '/concepts/al-saj-kitchen/index.html' },
    colour: '#F5B82E',
    ink: '#1F1512',
    web: { src: alSajWeb, alt: 'Al Saj Kitchen home page with a photo of Kerala fish curry' },
    phones: [
      { src: alSajHome, alt: 'Al Saj Kitchen home page on a phone' },
      { src: alSajRiver, alt: 'Al Saj Kitchen riverside section on a phone, with palms at sunset' },
      { src: alSajMenu, alt: 'Al Saj Kitchen menu on a phone' },
    ],
  },
  {
    slug: 'aryaas-park',
    name: 'Aryaas Park',
    text: 'A vegetarian restaurant in Panampilly Nagar, Kochi. Visitors see the menu, the opening hours and how to get there.',
    made: 'Website design concept',
    challenge: 'Hungry people want to know three things: what’s on the menu, is it open and where is it.',
    solution: 'A design that answers all three on the first screen.',
    features: ['Photo menu', 'Open or closed now', 'Directions', 'Swiggy and Zomato links'],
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
