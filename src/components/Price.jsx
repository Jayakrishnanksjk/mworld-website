import Button from './Button.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { included, larger, offer, price, readyIn, regularPrice } from '../data/offer.js'
import { whatsappLink } from '../data/site.js'
import { Link } from '../hooks/useRouter.jsx'

const left = offer && (offer.daysLeft === 1 ? 'Last day today' : `${offer.daysLeft} days left`)

/** The website price and the offer on it. */
function PriceCard({ className = '' }) {
  return (
    <div className={`rounded-[28px] bg-brand p-[clamp(26px,3.4vw,48px)] text-white ${className}`}>
      <h2 className="text-[clamp(30px,3vw,42px)]">Business website</h2>
      <p className="mt-7 text-xl font-bold">
        Starting from{offer && <> <s className="ml-1.5 decoration-2"><span className="sr-only">the regular price of </span>{regularPrice}</s></>}
      </p>
      <p className="mt-1 font-display text-[clamp(84px,9.4vw,144px)] leading-[.92] font-extrabold tracking-[-.04em]">{price}</p>
      <p className="mt-3 text-xl font-bold">plus GST, ready in {readyIn}</p>
      {offer && (
        <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-white px-5 py-3.5 text-lg leading-snug font-bold text-[#081a3a]">
          <span>{offer.name}, until {offer.lastDay}</span>
          <span className="rounded-full bg-[#ffc933] px-3 py-0.5 text-base">{left}</span>
        </p>
      )}
      <Button
        href={whatsappLink(`Hi 1000X, I’d like the business website from ${price}.`)}
        target="_blank"
        rel="noopener"
        className="mt-4 min-h-[60px] w-full bg-[#081a3a] px-6 border-[#081a3a]! text-white hover:bg-[#0f2a58]"
      >
        <WhatsAppIcon />Get this website
      </Button>
    </div>
  )
}

/** `compact` is for the home page: the price and the bigger options, with the full list on /pricing. */
export default function Price({ compact = false }) {
  if (compact) {
    return (
      <section id="price" className="wrap grid gap-x-[clamp(32px,5vw,80px)] gap-y-12 pt-[clamp(64px,8vw,120px)] lg:grid-cols-[minmax(0,.82fr)_minmax(0,1fr)] lg:items-center">
        <PriceCard />
        <div>
          <h2 className="section-title">What it costs</h2>
          <p className="mt-5 max-w-[44ch] text-xl leading-normal text-muted">
            The price includes the design, hosting, a blog, your QR code and support. Terms apply.
          </p>
          <Link href="/pricing" className="mt-3 inline-flex min-h-11 items-center text-xl font-bold underline decoration-brand decoration-2 underline-offset-6">See what you get and common questions</Link>
          <ul className="mt-9 border-t border-line">
            {larger.map(({ title, text, slug, topic }) => (
              <li key={title} className="border-b border-line py-6">
                <h3 className="text-[clamp(26px,2.4vw,34px)]"><Link href={`/solutions/${slug}`} className="underline-offset-6 hover:underline">{title}</Link></h3>
                <p className="mt-2 max-w-[48ch] leading-normal text-muted">{text}</p>
                <Link href={`/quote?topic=${encodeURIComponent(topic)}`} className="mt-2 inline-flex min-h-11 items-center font-bold underline decoration-brand decoration-2 underline-offset-6">Ask for a price</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  return (
    <section id="price" className="wrap pt-[clamp(64px,8vw,120px)]">
      <div className="grid gap-x-[clamp(32px,5vw,80px)] gap-y-12 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1fr)] lg:items-start">
        <PriceCard className="lg:sticky lg:top-26" />

        <div>
          <h2 className="section-title">What you get</h2>
          <ul className="mt-[clamp(24px,3vw,44px)] grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {included.map(({ icon, title, text }) => (
              <li key={title}>
                <Icon name={icon} className="size-9 text-brand" />
                <h3 className="mt-4 text-[25px] leading-tight tracking-[-.01em]">{title}</h3>
                <p className="mt-1.5 leading-normal text-muted">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-muted">Terms apply.</p>
        </div>
      </div>

      <div className="mt-[clamp(48px,6vw,88px)]">
        <h2 className="text-[clamp(30px,3.4vw,48px)]">Need something bigger?</h2>
        <p className="mt-3 max-w-[56ch] text-muted">We price these by what they need to do, and you see the price before we start.</p>
        <ul className="mt-7 border-t border-line">
          {larger.map(({ title, text, slug, topic }) => (
            <li key={title} className="grid gap-x-10 gap-y-2 border-b border-line py-7 lg:grid-cols-[minmax(0,.5fr)_minmax(0,1fr)_auto] lg:items-center">
              <h3 className="text-[clamp(26px,2.4vw,34px)]"><Link href={`/solutions/${slug}`} className="underline-offset-6 hover:underline">{title}</Link></h3>
              <p className="max-w-[52ch] text-muted">{text}</p>
              <Button href={`/quote?topic=${encodeURIComponent(topic)}`} className="mt-3 min-h-[50px] justify-self-start px-6 lg:mt-0">Ask for a price</Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
