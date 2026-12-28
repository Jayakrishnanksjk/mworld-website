import Button from './Button.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { included, offer, packages, price, readyIn, regularPrice } from '../data/offer.js'
import { whatsappLink } from '../data/site.js'
import { Link } from '../hooks/useRouter.jsx'

const left = offer && (offer.daysLeft === 1 ? 'Last day today' : `${offer.daysLeft} days left`)
const [website, ...larger] = packages

function Card({ title, text, points, tone, tick, cost, children }) {
  return (
    <li className={`flex flex-col rounded-[28px] p-[clamp(26px,2.4vw,36px)] ${tone}`}>
      <h3 className="text-[clamp(30px,2.6vw,38px)]">{title}</h3>
      <div className="mt-5 lg:min-h-[132px]">{cost}</div>
      <p className="mt-5 text-[19px] leading-snug font-bold">{text}</p>
      <ul className="mt-5 mb-8 grid gap-3 text-[19px] leading-snug font-bold">
        {points.map((point) => (
          <li key={point} className="flex gap-3"><Icon name="check" className={`mt-0.5 size-5 shrink-0 ${tick}`} />{point}</li>
        ))}
      </ul>
      <div className="mt-auto">{children}</div>
    </li>
  )
}

/** Three price cards. `compact` is for the home page; the full list of what you get is on /pricing. */
export default function Price({ compact = false }) {
  return (
    <section id="price" className="wrap pt-[clamp(64px,8vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <h2 className="section-title">What it costs</h2>
        {offer && (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[19px] font-bold lg:pb-3">
            {offer.name}, until {offer.lastDay}
            <span className="rounded-full bg-[#ffc933] px-3 py-0.5 text-[#2b1b00]">{left}</span>
          </p>
        )}
      </div>

      <ul className="mt-[clamp(28px,4vw,52px)] grid gap-4 lg:grid-cols-3 lg:gap-5">
        <Card
          {...website}
          tone="bg-brand text-white"
          tick="text-white"
          cost={
            <>
              <p className="text-[19px] font-bold">
                Starting from{offer && <> <s className="ml-1 decoration-2"><span className="sr-only">the regular price of </span>{regularPrice}</s></>}
              </p>
              <p className="font-display text-[clamp(68px,6vw,88px)] leading-none font-extrabold tracking-[-.04em]">{price}</p>
              <p className="mt-1 text-[19px] font-bold">plus GST, ready in {readyIn}</p>
            </>
          }
        >
          <Button
            href={whatsappLink(`Hi 1000X, I’d like the business website from ${price}.`)}
            target="_blank"
            rel="noopener"
            className="min-h-[58px] w-full bg-[#081a3a] px-6 border-[#081a3a]! text-white hover:bg-[#0f2a58]"
          >
            <WhatsAppIcon />Get this website
          </Button>
        </Card>
        {larger.map(({ slug, topic, ...card }) => (
          <Card
            key={card.title}
            {...card}
            tone="bg-surface"
            tick="text-brand"
            cost={
              <>
                <p className="font-display text-[clamp(38px,3.4vw,50px)] leading-[1.02] font-extrabold tracking-[-.03em]">Priced for you</p>
                <p className="mt-2 text-[19px] leading-snug text-muted">You see the price before we start.</p>
              </>
            }
          >
            <Button href={`/quote?topic=${encodeURIComponent(topic)}`} variant="primary" className="min-h-[58px] w-full px-6">Ask for a price</Button>
            <Link href={`/solutions/${slug}`} className="mt-2 flex min-h-11 items-center justify-center font-bold underline decoration-brand decoration-2 underline-offset-6">See how it works</Link>
          </Card>
        ))}
      </ul>

      {compact ? (
        <p className="mt-7 text-[19px] text-muted">
          <Link href="/pricing" className="font-bold text-text underline decoration-brand decoration-2 underline-offset-6">See everything you get and common questions</Link>. Terms apply.
        </p>
      ) : (
        <div className="pt-[clamp(56px,7vw,104px)]">
          <h2 className="text-[clamp(38px,4.8vw,68px)]">What you get with a business website</h2>
          <ul className="mt-[clamp(24px,3vw,48px)] grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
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
      )}
    </section>
  )
}
