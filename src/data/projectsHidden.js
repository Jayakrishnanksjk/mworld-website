// Projects that are ready but not on the site. Nothing here is published.
// To show one, move its entry and its imports into projects.js.
import labmWeb from '../assets/work/labm-web.webp'
import labmDeals from '../assets/work/labm-deals.webp'
import labmProduct from '../assets/work/labm-product.webp'
import labmMyDeals from '../assets/work/labm-my-deals.webp'
import labmCategories from '../assets/work/labm-categories.webp'
import primeadsWeb from '../assets/work/primeads-web.webp'
import primeadsPhone from '../assets/work/primeads-phone.webp'
import mstreamWeb from '../assets/work/mstream-web.webp'
import mstreamPhone from '../assets/work/mstream-phone.webp'

export const hiddenProjects = [
  {
    name: 'Labm',
    text: 'A group-buying app for local sellers in Kerala. Shoppers join a deal for ₹1 and unlock the group price when it fills.',
    made: 'Mobile app and website',
    link: { label: 'Visit labm.in', href: 'https://labm.in/' },
    headline: { phrase: 'marketplace', colour: '#00AEEF' },
    colour: '#0F3FA6',
    ink: '#FFFFFF',
    web: { src: labmWeb, alt: 'Labm website explaining how shoppers can trust its sellers' },
    phones: [
      { src: labmDeals, alt: 'Labm app: live group deals with prices and countdowns' },
      { src: labmProduct, alt: 'Labm app: a product page with its group price' },
      { src: labmMyDeals, alt: 'Labm app: My deals, with a deal unlocked and ready to pay' },
      { src: labmCategories, alt: 'Labm app: shopping categories' },
    ],
  },
  {
    name: 'PrimeAds',
    text: 'Advertisers find digital screens on a map, compare prices by the day and book the space.',
    made: 'Web platform',
    link: { label: 'Visit primeads.ai', href: 'https://primeads.ai/' },
    headline: { phrase: 'ad space', colour: '#A9DCEA' },
    colour: '#FFFFFF',
    ink: '#1F2F42',
    web: { src: primeadsWeb, alt: 'PrimeAds map of Kochi with a list of bookable advertising screens' },
    phones: [{ src: primeadsPhone, alt: 'PrimeAds map on a phone' }],
  },
  {
    name: 'mStream',
    text: 'Businesses design what plays on their digital screens and control every screen from one place.',
    made: 'Web platform and Android app',
    link: { label: 'Visit mStream', href: 'https://dms.family/mstream-home/' },
    headline: { phrase: 'café menu', colour: '#FF8200' },
    colour: '#FF8200',
    ink: '#1C0E00',
    web: { src: mstreamWeb, alt: 'mStream website with a restaurant menu playing on a digital screen' },
    phones: [{ src: mstreamPhone, alt: 'mStream website on a phone' }],
  },
]
