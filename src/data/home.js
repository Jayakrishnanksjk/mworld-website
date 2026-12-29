// The words on the home page.
export const hero = {
  // One entry for each line of the headline.
  lines: ['Websites and apps', 'that help your', 'business grow'],
  text: 'We plan, design and build them for growing businesses, established companies and startups. You work with one studio from the first idea to launch day and after.',
}

/** Who we work with: concise stage cards that route visitors to the right solution. */
export const situations = [
  {
    icon: 'bolt',
    who: 'Growing business',
    summary: 'Need a fast, modern website or online store that brings calls, WhatsApp enquiries, and direct orders.',
    link: { label: 'Explore websites', href: '/solutions/website-development' },
  },
  {
    icon: 'server',
    who: 'Established company',
    summary: 'Ready to replace paper, spreadsheets, and scattered updates with custom software linked to your billing tools.',
    link: { label: 'Explore custom software', href: '/solutions/custom-software' },
  },
  {
    icon: 'screen',
    who: 'New product or startup',
    summary: 'Have an app or SaaS idea you want designed, prototyped, and launched cleanly on web, Android, and iOS.',
    link: { label: 'Explore mobile apps', href: '/solutions/app-development' },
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
