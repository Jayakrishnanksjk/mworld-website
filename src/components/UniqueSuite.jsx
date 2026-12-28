import { useState } from 'react'
import Button from './Button.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import SolutionIllustration from './SolutionIllustration.jsx'
import { whatsappLink } from '../data/site.js'

const pillars = [
  {
    id: 'group-shopping',
    label: 'Group Shopping',
    badge: 'Social Commerce Engine',
    icon: 'users',
    title: 'Viral Group Shopping Engine',
    text: 'Turn every shopper into a promoter. Buyers lock wholesale prices for just ₹1, watch the live group counter climb, and share on WhatsApp to fill the group before the timer runs out. Unfilled deals auto-refund ₹1 to their wallet.',
    points: [
      '₹1 hold-your-spot checkout removes buyer hesitation',
      'Live progress counter, countdown timer & WhatsApp viral share',
      'Balance payment via UPI once unlocked + automatic wallet refunds',
      'Predictable bulk demand & dense neighbourhood deliveries',
    ],
    href: '/solutions/group-shopping',
    cta: 'Explore Group Shopping',
  },
  {
    id: 'multi-shop',
    label: 'Multi-Shop',
    badge: 'Marketplace & Chains',
    icon: 'store',
    title: 'Multi-Shop & Multi-Branch Platform',
    text: 'Launch a hyperlocal town marketplace or unify all your retail branches under one brand. Each shop gets its own inventory, hours, and order dashboard while payments split automatically.',
    points: [
      'Individual vendor & branch manager panels (web + mobile)',
      'GPS pin-code & radius-based nearby store discovery',
      'Automated split payouts via Razorpay Route / Cashfree',
      'Central super-admin analytics, coupons & unified wallet',
    ],
    href: '/solutions/multi-shop',
    cta: 'Explore Multi-Shop',
  },
  {
    id: 'delivery-app',
    label: 'Delivery Partner App',
    badge: 'Own Your Last Mile',
    icon: 'truck',
    title: 'Dedicated Delivery Partner App',
    text: 'Give your delivery fleet a lightweight Android & iOS app with smart order assignment, turn-by-turn routing, live customer map links on WhatsApp, OTP/photo Proof of Delivery, and COD ledgers.',
    points: [
      'Auto-assign nearest available rider with batched multi-drop routes',
      'Live customer tracking link sent automatically on WhatsApp',
      'OTP & doorstep photo Proof of Delivery (POD)',
      'Real-time COD cash-in-hand ledger & instant rider earnings',
    ],
    href: '/solutions/delivery-app',
    cta: 'Explore Delivery App',
  },
  {
    id: 'integrations',
    label: 'Billing, Payments & APIs',
    badge: 'Seamless Automation',
    icon: 'plug',
    title: 'Billing, Payment Gateway, WhatsApp & API Sync',
    text: 'Stop re-typing online orders into your accounting software. We wire your website and mobile app straight into TallyPrime, Zoho Books, Marg, Busy, payment gateways, and WhatsApp Business API.',
    points: [
      'Two-way TallyPrime GST sales vouchers, HSN & live stock sync',
      'Razorpay, Cashfree, PhonePe PG, UPI Intent & Stripe gateways',
      'Official WhatsApp Business API for alerts, invoices & chat bots',
      'Custom REST/Webhook APIs for Shiprocket, Delhivery & ERPs',
    ],
    href: '/solutions/integrations',
    cta: 'Explore Integrations',
  },
]

/** Interactive flagship showcase of 1000X's standout commerce & integration suite. */
export default function UniqueSuite() {
  const [activeId, setActiveId] = useState(pillars[0].id)
  const current = pillars.find((p) => p.id === activeId) ?? pillars[0]

  return (
    <section id="unique-suite" className="wrap pt-[clamp(64px,8vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-extrabold tracking-widest text-brand uppercase">Built to scale beyond a basic site</p>
          <h2 className="section-title mt-3 max-w-[16ch]">Unique commerce &amp; billing superpowers</h2>
        </div>
        <p className="max-w-[40ch] text-lg text-muted">
          From social Group Shopping and Multi-Shop marketplaces to Delivery Partner apps and seamless billing &amp; API sync.
        </p>
      </div>

      {/* Tab strip */}
      <div role="tablist" aria-label="Unique platform capabilities" className="mt-9 flex flex-wrap gap-2.5">
        {pillars.map((p) => {
          const on = p.id === activeId
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActiveId(p.id)}
              className={`inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 px-5 text-[17px] font-bold transition ${
                on
                  ? 'border-action bg-action text-white'
                  : 'border-line bg-surface text-text hover:border-brand'
              }`}
            >
              <Icon name={p.icon} className="size-5" />
              {p.label}
            </button>
          )
        })}
      </div>

      {/* Content stage */}
      <div className="mt-6 grid items-center gap-8 rounded-[30px] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-12 lg:p-11">
        <div>
          <span className="inline-block rounded-full bg-brand/15 px-3.5 py-1 text-sm font-extrabold text-brand">
            {current.badge}
          </span>
          <h3 className="mt-4 text-[clamp(32px,3.6vw,52px)] leading-[1.02]">{current.title}</h3>
          <p className="mt-4 text-lg leading-relaxed text-muted">{current.text}</p>

          <ul className="mt-6 grid gap-3">
            {current.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-[17px] font-semibold">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand/18 text-brand">
                  <Icon name="check" className="size-4" />
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={current.href} variant="primary">
              {current.cta}
              <Icon name="arrowRight" className="size-5" />
            </Button>
            <Button
              href={whatsappLink(`Hi 1000X, I’d like a live demo of ${current.title}.`)}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon className="size-4 text-[#25d366]" />
              Book live demo
            </Button>
          </div>
        </div>

        <div>
          <SolutionIllustration type={current.id} />
        </div>
      </div>
    </section>
  )
}
