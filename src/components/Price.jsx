import Button from './Button.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { included, offer, packages, price } from '../data/offer.js'
import { whatsappLink } from '../data/site.js'
import { Link } from '../hooks/useRouter.jsx'

const left = offer && (offer.daysLeft === 1 ? 'Last day today' : `${offer.daysLeft} days left`)

/** Three clear pricing tiers plus the complete "What you get" feature checklist. */
export default function Price({ compact = false }) {
  return (
    <section id="price" className="wrap pt-[clamp(64px,8vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-extrabold tracking-widest text-brand uppercase">Transparent pricing</p>
          <h2 className="section-title mt-3 max-w-[16ch]">Start fast, scale when you’re ready</h2>
        </div>
        {offer && (
          <p className="flex flex-wrap items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-bold">
            <span>{offer.name} until {offer.lastDay}</span>
            <span className="rounded-full bg-[#ffc933] px-2.5 py-0.5 text-xs font-extrabold text-[#081a3a]">{left}</span>
          </p>
        )}
      </div>

      {/* 3-tier pricing cards */}
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {packages.map((pkg) => (
          <article
            key={pkg.id}
            className={`flex flex-col justify-between rounded-[28px] p-7 lg:p-8 ${
              pkg.featured
                ? 'bg-brand text-white shadow-[0_24px_60px_rgba(47,128,237,.28)]'
                : 'border border-line bg-surface text-text'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[28px] leading-tight">{pkg.name}</h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                    pkg.featured ? 'bg-white text-[#081a3a]' : 'bg-brand/15 text-brand'
                  }`}
                >
                  {pkg.badge}
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-2.5">
                <p className="font-display text-[clamp(48px,4.8vw,68px)] leading-none font-extrabold tracking-[-.03em]">
                  {pkg.price}
                </p>
                {pkg.regular && (
                  <s className="text-xl font-bold opacity-80">{pkg.regular}</s>
                )}
              </div>
              <p className={`mt-2 text-sm font-bold ${pkg.featured ? 'text-white/90' : 'text-muted'}`}>{pkg.sub}</p>
              <p className={`mt-4 text-base leading-relaxed ${pkg.featured ? 'text-white/90' : 'text-muted'}`}>{pkg.summary}</p>

              <ul className="mt-6 grid gap-2.5 text-[15px] font-semibold">
                {pkg.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Icon name="check" className={`mt-0.5 size-4 shrink-0 ${pkg.featured ? 'text-[#ffc933]' : 'text-brand'}`} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid gap-2.5">
              {pkg.featured ? (
                <Button
                  href={whatsappLink(`Hi 1000X, I’d like the ${pkg.name} from ${price}.`)}
                  target="_blank"
                  rel="noopener"
                  className="min-h-[54px] w-full bg-[#081a3a] border-[#081a3a]! text-white hover:bg-[#0f2a58]"
                >
                  <WhatsAppIcon />
                  {pkg.cta}
                </Button>
              ) : (
                <Button href={`/quote?topic=${encodeURIComponent(pkg.quoteTopic)}`} variant="primary" className="min-h-[54px] w-full">
                  {pkg.cta}
                  <Icon name="arrowRight" className="size-4" />
                </Button>
              )}
              <Link
                href={`/quote?topic=${encodeURIComponent(pkg.quoteTopic)}`}
                className={`text-center text-sm font-bold underline-offset-4 hover:underline ${pkg.featured ? 'text-white/90' : 'text-muted'}`}
              >
                Or request a detailed breakdown
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Full feature checklist on /pricing; clean drill-down link on Home Page */}
      {compact ? (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-line bg-surface px-6 py-4">
          <p className="text-base font-semibold text-muted">
            Want to see everything included, our 4-step launch process, and common FAQs?
          </p>
          <Link href="/pricing" className="inline-flex items-center gap-1.5 text-base font-extrabold text-brand hover:underline">
            View full pricing &amp; FAQs
            <Icon name="arrowRight" className="size-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-14 rounded-[28px] border border-line bg-surface p-7 sm:p-10">
          <h3 className="text-[clamp(28px,3vw,42px)]">Included in our business website package</h3>
          <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {included.map(({ icon, title, text }) => (
              <li key={title}>
                <Icon name={icon} className="size-8 text-brand" />
                <h4 className="mt-3 font-display text-[22px] leading-tight font-extrabold">{title}</h4>
                <p className="mt-1.5 text-[15px] leading-normal text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
