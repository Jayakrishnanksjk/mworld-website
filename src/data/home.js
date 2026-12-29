// The words on the home page.
export const hero = {
  // Each word is heavier than the one before it, like the logo.
  title: 'Websites and apps that help your business grow',
  text: 'We plan, design and build them for growing businesses, established companies and startups. You work with one studio from the first idea to launch day and after.',
}

/** Who we work with: what brings them here, and what we do about it. */
export const situations = [
  {
    who: 'You run a growing business',
    problem: 'People look you up before they call. If your website is old, slow or missing, the next name on the list gets the call.',
    answer: 'We build a website that says what you do in seconds and makes it easy to call, message or buy.',
    link: { label: 'See websites', href: '/solutions/website-development' },
  },
  {
    who: 'You lead an established company',
    problem: 'Orders are on paper, stock is in Tally and updates are on WhatsApp. Nobody sees the whole picture until the end of the month.',
    answer: 'We build software around the way you already work, and connect it to the systems you want to keep.',
    link: { label: 'See custom software', href: '/solutions/custom-software' },
  },
  {
    who: 'You’re starting something new',
    problem: 'The idea is clear in your head, but you need something real to show customers, partners or investors.',
    answer: 'We turn it into screens you can tap through, then build the first version worth launching.',
    link: { label: 'See mobile apps', href: '/solutions/app-development' },
  },
]

export const services = ['website-development', 'ecommerce', 'app-development', 'custom-software', 'ui-ux-design']

/** Things we do on every project, so they can be held against us. */
export const promises = [
  { title: 'You see the price before we start', text: 'A written price and plan first. If something changes along the way, we agree it with you before we do it.' },
  { title: 'You try it before customers do', text: 'You open the work on your own phone, tap through it and tell us what to change.' },
  { title: 'It’s in your name', text: 'Apps are published under your own Google Play and Apple accounts. Sales go to your bank account, and we take no share of them.' },
  { title: 'It works with what you have', text: 'Tally, Zoho Books, Razorpay, WhatsApp Business and many others can stay. We connect to them.' },
  { title: 'One studio for all of it', text: 'Design, website, app, payments and billing come from the same people, so nothing gets lost between suppliers.' },
]

export const process = [
  { title: 'We talk', text: 'You tell us about the business, the customers and what isn’t working today.' },
  { title: 'We plan', text: 'You get a plan and a price: what we’ll make, in what order and by when.' },
  { title: 'We design', text: 'You see real screens on your phone and change them while changes are easy.' },
  { title: 'We build and launch', text: 'You test it, we put it live, and we stay to fix and improve it.' },
]
