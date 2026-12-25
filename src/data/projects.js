import grabzoSplash from '../assets/work/grabzo-splash.jpg'
import grabzoHome from '../assets/work/grabzo-home.jpg'
import grabzoVegetables from '../assets/work/grabzo-vegetables.jpg'
import grabzoCategories from '../assets/work/grabzo-categories.jpg'
import grabzoProduct from '../assets/work/grabzo-product.jpg'
import noolWeb from '../assets/work/nool-web.jpg'
import noolPhone from '../assets/work/nool-phone.jpg'
import matherWeb from '../assets/work/mather-web.jpg'
import matherHome from '../assets/work/mather-home.jpg'
import matherPieces from '../assets/work/mather-pieces.jpg'
import matherRing from '../assets/work/mather-ring.jpg'
import transAsiaWeb from '../assets/work/transasia-web.jpg'
import transAsiaHome from '../assets/work/transasia-home.jpg'
import transAsiaServices from '../assets/work/transasia-services.jpg'
import transAsiaRoute from '../assets/work/transasia-route.jpg'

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
]

// Order of the opening headline.
export const headlines = ['Nool', 'Grabzo', 'Mather Jewellers', 'Trans Asia Group']
  .map((name) => projects.find((p) => p.name === name))
  .filter((p) => p?.headline)
  .map((project) => ({ ...project.headline, project }))
