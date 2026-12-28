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

// To add a project: put a desktop screenshot (1280 x 800) and one or more
// phone screenshots in src/assets/work, import them above, and add an entry
// here. With several phone screens, the phone plays through them in order.
// For an app without a website, leave out `web` and give two more phone
// screens in `sides`; they stand behind the main phone. `link` is optional.
// The order here is the order on the page. Finished projects that are not on
// the site are kept in projectsHidden.js.
//   colour: fills the whole section while the project is showing
//   ink:    the text colour on top of it
//   tab:    a shorter name for the project buttons, when the name is long
//   headline: the colour behind the highlighted words at the top of the home page
//             while this project shows there. Leave it out to skip the project.
export const projects = [
  {
    name: 'Grabzo',
    text: 'A grocery app for fruit, vegetables and everyday essentials, with offers, points and quick checkout.',
    made: 'Mobile app',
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
    name: 'Nool',
    text: 'Bus owners see every trip, ticket and rupee from their phone, while conductors sell tickets on board.',
    made: 'Mobile app and website',
    link: { label: 'Visit noolweb.com', href: 'https://noolweb.com/' },
    headline: { phrase: 'bus fleet', colour: '#F2C230' },
    colour: '#F2C230',
    ink: '#1D1B1B',
    web: { src: noolWeb, alt: 'Nool website home page' },
    phones: [{ src: noolPhone, alt: 'Nool on a phone, with the day’s collection, expense and profit' }],
  },
  {
    name: 'VendEats',
    text: 'Vending and coffee machines for offices in Kochi and Trivandrum. Companies compare the models, then book a free visit or start a WhatsApp chat.',
    made: 'Website',
    link: { label: 'Visit vendeats.in', href: 'https://vendeats.in/' },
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
    name: 'Mather Jewellers',
    tab: 'Mather',
    text: 'A jewellery house with Kerala’s classic designs. Couples can see their names engraved on a ring before they visit.',
    // Change to 'Website' once the client has signed and the site is live.
    made: 'Website design concept',
    link: { label: 'View the design', href: 'concepts/mather-jewellers/index.html' },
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
    name: 'Trans Asia Group',
    tab: 'Trans Asia',
    text: 'A shipping company moving cargo since 1992. Customers pick two ports and watch the sea route draw itself on the map.',
    // Change to 'Website' once the client has signed and the site is live.
    made: 'Website design concept',
    link: { label: 'View the design', href: 'concepts/trans-asia-group/index.html' },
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
    name: 'Aryaas Regent',
    text: 'A hotel with a vegetarian restaurant downstairs. Guests compare rooms and rates, then send an enquiry for the banquet hall.',
    // Change to 'Website' once the client has signed and the site is live.
    made: 'Website design concept',
    link: { label: 'View the design', href: 'concepts/aryaas-regent/index.html' },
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
    name: 'RS Brothers',
    text: 'A clothing chain with showrooms across Telangana and Andhra Pradesh. Shoppers pick a silk saree by its colour and the page changes to match.',
    // Change to 'Website' once the client has signed and the site is live.
    made: 'Website design concept',
    link: { label: 'View the design', href: 'concepts/rs-brothers/index.html' },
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
    name: 'Supreme Plaza',
    tab: 'Supreme',
    text: 'A supermarket in Kundara. Shoppers tap photos of groceries to make a list, then send it to the shop on WhatsApp.',
    // Change to 'Website' once the client has signed and the site is live.
    made: 'Website design concept',
    link: { label: 'View the design', href: 'concepts/supreme-plaza/index.html' },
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
    name: 'Al Saj Kitchen',
    tab: 'Al Saj',
    text: 'A restaurant on the Periyar in Aluva, serving chatti choru. Visitors tap to see what goes in the pot and browse the full menu.',
    // Change to 'Website' once the client has signed and the site is live.
    made: 'Website design concept',
    link: { label: 'View the design', href: 'concepts/al-saj-kitchen/index.html' },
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
    name: 'Aryaas Park',
    text: 'A vegetarian restaurant in Panampilly Nagar, Kochi. Visitors see the menu, the opening hours and how to get there.',
    // Change to 'Website' once the client has signed and the site is live.
    made: 'Website design concept',
    link: { label: 'View the design', href: 'concepts/aryaas-park/index.html' },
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

// Order of the opening headline.
export const headlines = ['Nool', 'Grabzo', 'Mather Jewellers', 'Trans Asia Group']
  .map((name) => projects.find((p) => p.name === name))
  .filter((p) => p?.headline)
  .map((project) => ({ ...project.headline, project }))
