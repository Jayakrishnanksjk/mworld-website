import grabzoSplash from '../assets/work/grabzo-splash.webp'
import grabzoHome from '../assets/work/grabzo-home.webp'
import grabzoHomeSmall from '../assets/work/small/grabzo-home.webp'
import grabzoVegetables from '../assets/work/grabzo-vegetables.webp'
import grabzoVegetablesSmall from '../assets/work/small/grabzo-vegetables.webp'
import grabzoCategories from '../assets/work/grabzo-categories.webp'
import grabzoCategoriesSmall from '../assets/work/small/grabzo-categories.webp'
import grabzoProduct from '../assets/work/grabzo-product.webp'
import grabzoProductSmall from '../assets/work/small/grabzo-product.webp'
import noolWeb from '../assets/work/nool-web.webp'
import noolWebSmall from '../assets/work/small/nool-web.webp'
import noolPhone from '../assets/work/nool-phone.webp'
import mstreamWeb from '../assets/work/mstream-web.webp'
import mstreamWebSmall from '../assets/work/small/mstream-web.webp'
import mstreamHome from '../assets/work/mstream-home.webp'
import matherStoreWeb from '../assets/work/mather-store-web.webp'
import matherStoreWebSmall from '../assets/work/small/mather-store-web.webp'
import matherStoreHome from '../assets/work/mather-store-home.webp'
import vendEatsWeb from '../assets/work/vendeats-web.webp'
import vendEatsWebSmall from '../assets/work/small/vendeats-web.webp'
import vendEatsHome from '../assets/work/vendeats-home.webp'
import vendEatsMachines from '../assets/work/vendeats-machines.webp'
import vendEatsCoffee from '../assets/work/vendeats-coffee.webp'
import htlAirconWeb from '../assets/work/htlaircon-web.webp'
import htlAirconWebSmall from '../assets/work/small/htlaircon-web.webp'
import htlAirconHome from '../assets/work/htlaircon-home.webp'
import matherWeb from '../assets/work/mather-web.webp'
import matherWebSmall from '../assets/work/small/mather-web.webp'
import matherHome from '../assets/work/mather-home.webp'
import matherPieces from '../assets/work/mather-pieces.webp'
import matherRing from '../assets/work/mather-ring.webp'
import transAsiaWeb from '../assets/work/transasia-web.webp'
import transAsiaWebSmall from '../assets/work/small/transasia-web.webp'
import transAsiaHome from '../assets/work/transasia-home.webp'
import transAsiaServices from '../assets/work/transasia-services.webp'
import transAsiaRoute from '../assets/work/transasia-route.webp'
import regentWeb from '../assets/work/regent-web.webp'
import regentWebSmall from '../assets/work/small/regent-web.webp'
import regentHome from '../assets/work/regent-home.webp'
import regentRooms from '../assets/work/regent-rooms.webp'
import regentRestaurant from '../assets/work/regent-restaurant.webp'
import rsBrothersWeb from '../assets/work/rsbrothers-web.webp'
import rsBrothersWebSmall from '../assets/work/small/rsbrothers-web.webp'
import rsBrothersHome from '../assets/work/rsbrothers-home.webp'
import rsBrothersMenswear from '../assets/work/rsbrothers-menswear.webp'
import rsBrothersGold from '../assets/work/rsbrothers-gold.webp'
import supremeWeb from '../assets/work/supreme-web.webp'
import supremeWebSmall from '../assets/work/small/supreme-web.webp'
import supremeHome from '../assets/work/supreme-home.webp'
import supremeShelf from '../assets/work/supreme-shelf.webp'
import supremeAisles from '../assets/work/supreme-aisles.webp'
import alSajWeb from '../assets/work/alsaj-web.webp'
import alSajWebSmall from '../assets/work/small/alsaj-web.webp'
import alSajHome from '../assets/work/alsaj-home.webp'
import alSajRiver from '../assets/work/alsaj-river.webp'
import alSajMenu from '../assets/work/alsaj-menu.webp'
import parkWeb from '../assets/work/park-web.webp'
import parkWebSmall from '../assets/work/small/park-web.webp'
import parkHome from '../assets/work/park-home.webp'
import parkDishes from '../assets/work/park-dishes.webp'
import parkVisit from '../assets/work/park-visit.webp'

export const projects = [
  {
    slug: 'grabzo',
    name: 'Grabzo',
    text: 'A grocery app for fruit, vegetables and everyday essentials, with offers, points and quick checkout.',
    made: 'Mobile app',
    challenge: 'People wanted to order fresh food from their phone without hunting through menus.',
    solution: 'A shopping app with pictures for every category, pack sizes to choose from, points and a short checkout.',
    industry: 'Grocery and daily essentials',
    status: 'Live on Google Play',
    did: ['Product design', 'Android app', 'Store listing'],
    approach: 'Groceries are bought in small sizes, often, and by people in a hurry. So the app is built around recognising things by sight and adding them in one tap, with the basket always in view.',
    decisions: [
      { title: 'Shop by picture', text: 'Every category has its own photo, so finding vegetables or fresh milk doesn’t depend on reading or typing.' },
      { title: 'Pack sizes on the card', text: 'Shoppers choose 300 g or 500 g right in the list, without opening each product.' },
      { title: 'The basket never leaves', text: 'A bar at the bottom shows how many items are in the cart and goes straight to checkout.' },
    ],
    now: 'Grabzo is on Google Play. Shoppers can browse, collect points, use coupons, pay and follow the order in one app.',
    features: ['Android app', 'Offers and loyalty points', 'UPI checkout', 'Order status'],
    link: { label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.mstream.grabzo' },
    headline: { phrase: 'grocery store', colour: '#63BF6B' },
    colour: '#2F6E38',
    ink: '#FFFFFF',
    phones: [
      { src: grabzoSplash, alt: 'Grabzo app opening screen' },
      { src: grabzoHome, srcSet: `${grabzoHomeSmall} 300w, ${grabzoHome} 540w`, alt: 'Grabzo app: home, with offers and popular products' },
      { src: grabzoVegetables, srcSet: `${grabzoVegetablesSmall} 300w, ${grabzoVegetables} 540w`, alt: 'Grabzo app: vegetables with sizes and prices' },
    ],
    sides: [
      { src: grabzoCategories, srcSet: `${grabzoCategoriesSmall} 300w, ${grabzoCategories} 540w`, alt: 'Grabzo app: all categories' },
      { src: grabzoProduct, srcSet: `${grabzoProductSmall} 300w, ${grabzoProduct} 540w`, alt: 'Grabzo app: a product page' },
    ],
  },
  {
    slug: 'nool',
    name: 'Nool',
    text: 'Bus owners see every trip, ticket and rupee from their phone, while conductors sell tickets on board.',
    made: 'Mobile app and website',
    challenge: 'Bus owners waited for paper slips at the end of the day to know what they had earned.',
    solution: 'A ticket app for conductors on the bus, and a live view of collection, expense and profit for owners.',
    industry: 'Bus transport',
    status: 'Live',
    did: ['Product design', 'Mobile app', 'Website'],
    approach: 'Two kinds of people use Nool, and they want different things. Owners want the day’s money at a glance. Passengers want their bus. The website asks which one you are before it says anything else.',
    decisions: [
      { title: 'Two doors on the first screen', text: '“I run buses” and “I’m a passenger” send each visitor to the part made for them.' },
      { title: 'Three numbers first', text: 'Collection, expense and profit sit together at the top of the owner’s day, with the split between UPI and cash under them.' },
      { title: 'One loud colour', text: 'Yellow and black carry the app, the website and the logo, so Nool is easy to recognise anywhere.' },
    ],
    now: 'Nool is live, with the app on Google Play and its own website for bus owners and passengers.',
    features: ['Live collection', 'Tickets on board', 'Expenses and profit', 'Website'],
    link: { label: 'Visit noolweb.com', href: 'https://noolweb.com/' },
    headline: { phrase: 'bus fleet', colour: '#F2C230' },
    colour: '#F2C230',
    ink: '#1D1B1B',
    web: { src: noolWeb, srcSet: `${noolWebSmall} 720w, ${noolWeb} 1280w`, alt: 'Nool website home page' },
    phones: [{ src: noolPhone, alt: 'Nool on a phone, with the day’s collection, expense and profit' }],
  },
  {
    slug: 'mstream',
    name: 'mStream',
    text: 'One design and publishing studio for 4K TV signage, Instagram, Facebook, print PDFs and motion reels — synced from live data across 78 railway stations and 150+ shops.',
    made: 'Custom software platform',
    challenge: 'Shops, restaurants and transit teams had to redesign every menu, offer and price change separately for TV screens, social media and print.',
    solution: 'A custom multi-channel studio where one master design connects to live sheet data and publishes to 4K TV signage, social feeds, print-ready PDFs and MP4 reels automatically.',
    industry: 'Digital signage & multi-channel publishing',
    status: 'Live SaaS platform',
    did: ['Custom software architecture', 'Web studio & live data sync', '4K signage & multi-channel export'],
    approach: 'When a store changes a price or launches a weekend offer, every screen and post should update together without manual rework. mStream turns one layout into four ready-to-publish formats in seconds.',
    decisions: [
      { title: 'One source of truth', text: 'Connect a store menu or price sheet once; changing a single row updates every paired TV screen and export.' },
      { title: 'Four channels from one canvas', text: 'Outputs 16:9 4K TV signage, 4:5 Instagram/Facebook posts, 300 DPI print PDFs and 9:16 MP4 reels.' },
      { title: 'Built for real-world scale', text: 'Runs reliably across 78 railway stations, 150+ restaurants & shops and 50+ vending machines.' },
    ],
    now: 'mStream is live at mstream.in, powering digital signage and multi-channel publishing for retail, hospitality and transit teams.',
    features: ['4K TV signage', 'Live data sync', 'Social & print PDF export', 'MP4 motion reels'],
    link: { label: 'Visit mstream.in', href: 'https://mstream.in/' },
    headline: { phrase: 'signage studio', colour: '#FF6B1A' },
    colour: '#111827',
    ink: '#FFFFFF',
    web: { src: mstreamWeb, srcSet: `${mstreamWebSmall} 720w, ${mstreamWeb} 1280w`, alt: 'mStream custom software platform home page' },
    phones: [{ src: mstreamHome, alt: 'mStream platform on mobile' }],
  },
  {
    slug: 'mather-store',
    name: 'MATHER Online Store',
    text: 'A fast heritage supermarket web store themed around MATHER (Est. 1967), connecting every customer basket to WhatsApp with a unique Order ID tracked live in the store Admin Portal.',
    made: 'Online store & admin portal',
    challenge: 'Shoppers wanted to pick daily essentials in seconds and confirm on WhatsApp, while store staff needed a structured way to track every WhatsApp order without losing messages.',
    solution: 'A lightweight online store with live search, category filters, 1-tap basket checkout that generates a unique Order ID in WhatsApp, and a built-in Admin Portal to track statuses and update prices live.',
    industry: 'Supermarket & online grocery',
    status: 'Interactive store reference',
    did: ['Brand-themed storefront', 'WhatsApp Order ID checkout', 'Admin order tracking portal'],
    approach: 'Built for everyday grocery speed: customers tap items straight into the basket, send one structured WhatsApp message carrying a unique Order ID (e.g. MTH-2612-8419), and staff manage packing, delivery status and daily prices in the Admin Portal.',
    decisions: [
      { title: 'Unique Order ID on every WhatsApp order', text: 'Every checkout generates a unique Order ID inside the WhatsApp message and logs the order automatically.' },
      { title: 'Admin Portal tracking', text: 'Staff search orders by Order ID, update status from New to Delivered, and edit store prices live.' },
      { title: 'Themed to MATHER (Est. 1967)', text: 'Heritage emerald green, serif wordmark, and clean product cards make everyday ordering effortless on phone and desktop.' },
    ],
    now: 'Try the live interactive storefront, place a test WhatsApp order to generate an Order ID, and track it inside the built-in Admin Portal.',
    features: ['WhatsApp unique Order ID', 'Admin Portal tracking', 'Live price updates', 'UPI & Cash on Delivery'],
    link: { label: 'Try live MATHER store', href: '/templates/mather-store/index.html' },
    headline: { phrase: 'online supermarket', colour: '#1C6E5A' },
    colour: '#1C6E5A',
    ink: '#FFFFFF',
    web: { src: matherStoreWeb, srcSet: `${matherStoreWebSmall} 720w, ${matherStoreWeb} 1280w`, alt: 'MATHER Online Store desktop storefront' },
    phones: [{ src: matherStoreHome, alt: 'MATHER Online Store on mobile' }],
  },
  {
    slug: 'vendeats',
    name: 'VendEats',
    text: 'Vending and coffee machines for offices in Kochi and Trivandrum. Companies compare the models, then book a free visit or start a WhatsApp chat.',
    made: 'Website',
    challenge: 'Office managers had to compare vending and coffee machines before asking for a visit.',
    solution: 'A website that sets the machines side by side, with a WhatsApp button to book a visit.',
    industry: 'Office vending and coffee',
    status: 'Live website',
    did: ['Website design', 'Website build', 'WhatsApp enquiries'],
    approach: 'The person choosing a vending machine is usually an office manager with little time and no wish to talk to sales yet. The site answers what it is, where it works and what it costs to start, then offers a visit.',
    decisions: [
      { title: 'Says it in one line', text: '“Vending machines in Kochi and Trivandrum” tells visitors in a second whether this is for them.' },
      { title: 'Two ways to say yes', text: 'Book a free visit, or start a WhatsApp chat. Both sit on the first screen.' },
      { title: 'A page for each machine', text: 'Snacks and coffee are chosen by different people for different reasons, so each has its own page.' },
    ],
    now: 'The website is live at vendeats.in, with visit bookings and WhatsApp chat built in.',
    features: ['Machine comparison', 'WhatsApp booking', 'Free visit request', 'Made for phones'],
    link: { label: 'Visit vendeats.in', href: 'https://vendeats.in/' },
    headline: { phrase: 'vending fleet', colour: '#231F20' },
    colour: '#231F20',
    ink: '#FFFFFF',
    web: { src: vendEatsWeb, srcSet: `${vendEatsWebSmall} 720w, ${vendEatsWeb} 1280w`, alt: 'VendEats website home page' },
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
    industry: 'MEP engineering',
    status: 'Live website',
    did: ['Website design', 'Website build', 'Project enquiries'],
    approach: 'Large projects are awarded to companies that look able to deliver them. The site opens with real scale, then sorts the work so a consultant or developer can go straight to their own kind of building.',
    decisions: [
      { title: 'Scale before story', text: 'Team strength, cities and capacity are on the first screen, because those are the first things a client checks.' },
      { title: 'Sorted two ways', text: 'Visitors can look by service or by industry, whichever way they think about their project.' },
      { title: 'Quiet, with one red', text: 'Dark photography and a single red button keep attention on the work and the enquiry.' },
    ],
    now: 'The website is live at htlaircon.com and gives the company one place to send clients, consultants and suppliers.',
    features: ['Services by industry', 'Project enquiries', 'Company profile', 'Made for phones'],
    link: { label: 'Visit htlaircon.com', href: 'https://www.htlaircon.com/' },
    headline: { phrase: 'MEP engineering', colour: '#F41D35' },
    colour: '#16181D',
    ink: '#FFFFFF',
    web: { src: htlAirconWeb, srcSet: `${htlAirconWebSmall} 720w, ${htlAirconWeb} 1280w`, alt: 'HTL Aircon website home page' },
    phones: [
      { src: htlAirconHome, alt: 'HTL Aircon mobile website home page' },
    ],
  },
  {
    slug: 'mather-jewellers',
    name: 'Mather Jewellery',
    tab: 'Mather',
    text: 'A jewellery house with Kerala’s classic designs. Couples can see their names engraved on a ring before they visit.',
    made: 'Website design concept',
    challenge: 'Buying a wedding ring starts long before the visit to the shop.',
    solution: 'A design where couples type their names and see them engraved on a ring.',
    industry: 'Jewellery',
    status: 'Design concept',
    did: ['Creative direction', 'Website design', 'Working prototype'],
    approach: 'Jewellery is bought with feeling and checked with care. The design slows down, shows one piece at a time, and gives couples something to do together before they visit.',
    decisions: [
      { title: 'Names on a ring', text: 'Couples type two names and see them engraved, which is a reason to come in and a reason to share the page.' },
      { title: 'Kerala’s own designs', text: 'Palakka mala and jhimikki come first, shown on kasavu cloth instead of a plain white box.' },
      { title: 'Room around every piece', text: 'Large pictures and few words, the way a good showroom uses its counters.' },
    ],
    now: 'This is a working page you can open and use.',
    features: ['Ring engraving preview', 'Classic Kerala designs', 'Shop enquiry', 'Made for phones'],
    link: { label: 'View the design', href: '/concepts/mather-jewellers/index.html' },
    headline: { phrase: 'jewellery store', colour: '#E2B65E' },
    colour: '#5A1226',
    ink: '#FBF0DC',
    web: { src: matherWeb, srcSet: `${matherWebSmall} 720w, ${matherWeb} 1280w`, alt: 'Mather Jewellery home page with a gold palakka mala on kasavu cloth' },
    phones: [
      { src: matherHome, alt: 'Mather Jewellery home page on a phone' },
      { src: matherPieces, alt: 'A pair of jhimikki earrings on the Mather Jewellery page' },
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
    industry: 'Shipping and logistics',
    status: 'Design concept',
    did: ['Creative direction', 'Website design', 'Working prototype'],
    approach: 'A cargo customer has one question before calling: do you go where I need to go? The design answers it with a map instead of a list of ports.',
    decisions: [
      { title: 'The map does the selling', text: 'Pick two ports and the sea route draws itself between them.' },
      { title: 'Services by journey', text: 'Liner, coastal, road, shared containers and air sit together, because one shipment often uses several.' },
      { title: 'Colours of deep water', text: 'Dark blues hold the photographs together and keep the yellow for actions.' },
    ],
    now: 'This is a working page you can open and use.',
    features: ['Sea route map', 'Service pages', 'Enquiry form', 'Made for phones'],
    link: { label: 'View the design', href: '/concepts/trans-asia-group/index.html' },
    headline: { phrase: 'shipping line', colour: '#38B6C4' },
    colour: '#075B78',
    ink: '#FFFFFF',
    web: { src: transAsiaWeb, srcSet: `${transAsiaWebSmall} 720w, ${transAsiaWeb} 1280w`, alt: 'Trans Asia Group home page with tugboats guiding a container ship into port' },
    phones: [
      { src: transAsiaHome, alt: 'Trans Asia Group home page on a phone' },
      { src: transAsiaRoute, alt: 'A sea route from Cochin drawn on a map' },
      { src: transAsiaServices, alt: 'Trans Asia Group services on a phone, with a container ship at sea' },
    ],
  },
  {
    slug: 'aryaas-regent',
    name: 'Aryaas Regent',
    text: 'A hotel with a vegetarian restaurant downstairs. Guests compare rooms and rates, then send an enquiry for the banquet hall.',
    made: 'Website design concept',
    challenge: 'Guests and event planners were looking for rooms, food and the hall in one place.',
    solution: 'A design with room rates to compare, the restaurant menu and a banquet enquiry.',
    industry: 'Hotel and restaurant',
    status: 'Design concept',
    did: ['Creative direction', 'Website design', 'Working prototype'],
    approach: 'The same building serves three kinds of guest: someone staying, someone eating and someone planning an event. The design gives each a clear way in.',
    decisions: [
      { title: 'Rates side by side', text: 'Rooms can be compared on one screen without opening each one.' },
      { title: 'The restaurant is part of the story', text: '“Sleep upstairs. Eat pure veg downstairs.” says in one line what sets the hotel apart.' },
      { title: 'The hall has its own place', text: 'People planning an event see the banquet hall without reading about rooms first.' },
    ],
    now: 'This is a working page you can open and use.',
    features: ['Rooms and rates', 'Restaurant menu', 'Banquet enquiry', 'Made for phones'],
    link: { label: 'View the design', href: '/concepts/aryaas-regent/index.html' },
    colour: '#4F7566',
    ink: '#FFFFFF',
    web: { src: regentWeb, srcSet: `${regentWebSmall} 720w, ${regentWeb} 1280w`, alt: 'Aryaas Regent home page with the hotel lit up at dusk' },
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
    industry: 'Clothing and jewellery retail',
    status: 'Design concept',
    did: ['Creative direction', 'Website design', 'Working prototype'],
    approach: 'People shop for a silk saree by colour first. So the design begins with colour, and lets the page follow the choice.',
    decisions: [
      { title: 'Pick a colour, change the page', text: 'Choosing a saree turns the whole page to match it.' },
      { title: 'Showrooms by city', text: 'Shoppers find the nearest branch without reading a long address list.' },
      { title: 'Room for every department', text: 'Menswear, gold and silver have their own space without crowding the sarees.' },
    ],
    now: 'This is a working page you can open and use.',
    features: ['Shop by colour', 'Showroom finder', 'Gold and silver section', 'Made for phones'],
    link: { label: 'View the design', href: '/concepts/rs-brothers/index.html' },
    colour: '#C4121A',
    ink: '#FFFFFF',
    web: { src: rsBrothersWeb, srcSet: `${rsBrothersWebSmall} 720w, ${rsBrothersWeb} 1280w`, alt: 'RS Brothers home page with six silk sarees side by side' },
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
    industry: 'Supermarket',
    status: 'Design concept',
    did: ['Creative direction', 'Website design', 'Working prototype'],
    approach: 'Many families already send their grocery list to the shop on WhatsApp. The design makes that list quicker to write instead of asking them to change the habit.',
    decisions: [
      { title: 'Tap photos to make a list', text: 'No typing and no spelling. Each tap adds an item.' },
      { title: 'Sent on WhatsApp', text: 'The finished list opens as a message to the shop, so there is no login and nothing to install.' },
      { title: 'Departments like the shop', text: 'The page follows the aisles that regular customers already know.' },
    ],
    now: 'This is a working page you can open and use.',
    features: ['Tap-to-add list', 'WhatsApp orders', 'Departments', 'No login'],
    link: { label: 'View the design', href: '/concepts/supreme-plaza/index.html' },
    colour: '#00AEEF',
    ink: '#08263D',
    web: { src: supremeWeb, srcSet: `${supremeWebSmall} 720w, ${supremeWeb} 1280w`, alt: 'Supreme Plaza home page with shelves of fresh vegetables' },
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
    industry: 'Restaurant',
    status: 'Design concept',
    did: ['Creative direction', 'Website design', 'Working prototype'],
    approach: 'The food and the river are the reasons to go. The design puts both in front of the visitor before asking them to read anything.',
    decisions: [
      { title: 'Food first', text: 'Chatti choru fills the first screen, with directions one tap away.' },
      { title: 'A photo for every part of the menu', text: 'The picture changes as visitors move from mandhi to seafood to juice.' },
      { title: 'Open or closed, right now', text: 'The page works out the time, so nobody drives to a closed kitchen.' },
    ],
    now: 'This is a working page you can open and use.',
    features: ['Photo menu', 'Open or closed now', 'Prices in rupees', 'Directions'],
    link: { label: 'View the design', href: '/concepts/al-saj-kitchen/index.html' },
    colour: '#F5B82E',
    ink: '#1F1512',
    web: { src: alSajWeb, srcSet: `${alSajWebSmall} 720w, ${alSajWeb} 1280w`, alt: 'Al Saj Kitchen home page with a photo of Kerala fish curry' },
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
    industry: 'Restaurant',
    status: 'Design concept',
    did: ['Creative direction', 'Website design', 'Working prototype'],
    approach: 'Someone hungry decides in seconds. The design answers the three things they ask, in the order they ask them.',
    decisions: [
      { title: 'Three answers on one screen', text: 'What’s on the menu, is it open and where is it.' },
      { title: 'A menu you can see', text: 'Photos of the dishes do the work that a long list can’t.' },
      { title: 'Order the way they already do', text: 'Links to Swiggy and Zomato sit beside directions to the table.' },
    ],
    now: 'This is a working page you can open and use.',
    features: ['Photo menu', 'Open or closed now', 'Directions', 'Swiggy and Zomato links'],
    link: { label: 'View the design', href: '/concepts/aryaas-park/index.html' },
    colour: '#12391F',
    ink: '#FFFFFF',
    web: { src: parkWeb, srcSet: `${parkWebSmall} 720w, ${parkWeb} 1280w`, alt: 'Aryaas Park home page with a photo of a long dosa, sambar and chutneys' },
    phones: [
      { src: parkHome, alt: 'Aryaas Park home page on a phone' },
      { src: parkDishes, alt: 'Aryaas Park favourite dishes on a phone' },
      { src: parkVisit, alt: 'Aryaas Park lunch and dinner section on a phone' },
    ],
  },
]

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug)

export const isConcept = (p) => p.made.includes('concept')
export const liveProjects = projects.filter((p) => !isConcept(p))

// Order of the opening hero banner showcase.
export const headlines = ['VendEats', 'HTL Aircon', 'Nool', 'Grabzo']
  .map((name) => projects.find((p) => p.name === name))
  .filter((p) => p?.headline)
  .map((project) => ({ ...project.headline, project }))
