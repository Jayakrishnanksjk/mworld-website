import Button from './Button.jsx'
import { solutions } from '../data/solutions.js'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { whatsappLink } from '../data/site.js'
import { Link } from '../hooks/useRouter.jsx'

const iconMap = {
  'website-development': 'screen',
  ecommerce: 'card',
  'group-shopping': 'users',
  'multi-shop': 'store',
  'delivery-app': 'truck',
  'app-development': 'bolt',
  integrations: 'plug',
}

/** Core services & unique features overview with drill-down links to dedicated pages. */
export default function SolutionsGrid() {
  return (
    <section id="solutions" className="wrap pt-[clamp(64px,8vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-extrabold tracking-widest text-brand uppercase">End-to-end digital engineering</p>
          <h2 className="section-title mt-3 max-w-[16ch]">Everything you need to sell, sync &amp; scale</h2>
        </div>
        <Link href="/solutions" className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-surface px-5 py-2.5 text-base font-bold transition hover:border-brand">
          Compare all solutions
          <Icon name="arrowRight" className="size-4" />
        </Link>
      </div>

      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {solutions.map((s, idx) => (
          <li
            key={s.slug}
            className={`group flex flex-col rounded-[26px] border border-line bg-surface p-7 transition hover:-translate-y-0.5 hover:border-brand ${
              idx === solutions.length - 1 ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-10' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-brand">
                  <Icon name={iconMap[s.slug] ?? 'spark'} className="size-6" />
                </span>
                <span className="rounded-full border border-line bg-ink px-3 py-1 text-xs font-extrabold text-muted">
                  {s.badge}
                </span>
              </div>
              <h3 className="mt-5 text-[clamp(26px,2.2vw,34px)] leading-tight">{s.name}</h3>
              <p className="mt-2.5 text-base leading-relaxed text-muted">{s.summary}</p>
            </div>

            <div className={idx === solutions.length - 1 ? 'mt-6 lg:mt-0' : 'mt-5 flex flex-1 flex-col'}>
              <ul className={`grid gap-2 text-[15px] font-semibold text-text/90 ${idx === solutions.length - 1 ? 'sm:grid-cols-2' : ''}`}>
                {s.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                <Link
                  href={`/solutions/${s.slug}`}
                  className="inline-flex items-center gap-2 text-base font-extrabold text-brand transition group-hover:gap-3"
                >
                  Explore {s.shortName}
                  <Icon name="arrowRight" className="size-4" />
                </Link>
                <Link href={`/quote?topic=${encodeURIComponent(s.shortName)}`} className="text-sm font-bold text-muted hover:text-text">
                  Get quote
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Conversion banner CTA */}
      <div className="mt-8 flex flex-col justify-between gap-6 rounded-[26px] border border-brand/35 bg-brand/10 p-6 sm:p-8 lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-extrabold tracking-widest text-brand uppercase">Free Architecture &amp; Pricing Roadmap</p>
          <h3 className="mt-1.5 text-[clamp(24px,2.4vw,34px)] leading-tight">
            Not sure which combination fits your business?
          </h3>
          <p className="mt-1.5 max-w-[54ch] text-base text-muted">
            Tell us what you sell and how you bill today — we’ll recommend the exact website, app, and integration setup with a transparent quote.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button href="/quote" variant="primary">
            Get free roadmap
            <Icon name="arrowRight" className="size-4" />
          </Button>
          <Button
            href={whatsappLink('Hi 1000X, help me pick the right website/app/commerce stack for my business.')}
            target="_blank"
            rel="noopener"
          >
            <WhatsAppIcon className="size-4 text-[#25d366]" />
            Ask on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}
