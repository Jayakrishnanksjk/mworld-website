import Button from './Button.jsx'
import { testimonials } from '../data/clients.js'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { whatsappLink } from '../data/site.js'
import { Link } from '../hooks/useRouter.jsx'

/** Client testimonials with concrete outcomes, drill-down case study links, and a conversion CTA strip. */
export default function Testimonials() {
  return (
    <section className="wrap pt-[clamp(64px,8vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-extrabold tracking-widest text-brand uppercase">Client stories &amp; references</p>
          <h2 className="section-title mt-3 max-w-[15ch]">Built with real businesses, backed by results</h2>
        </div>
        <Link href="/work" className="inline-flex items-center gap-2 text-base font-bold text-brand hover:underline">
          Explore all case studies
          <Icon name="arrowRight" className="size-4" />
        </Link>
      </div>

      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.company} className="flex flex-col justify-between rounded-[26px] border border-line bg-surface p-7 lg:p-8">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#f59e0b] text-lg tracking-wider" aria-label="5 out of 5 stars">★★★★★</span>
                <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-extrabold text-brand">
                  {t.metric}
                </span>
              </div>
              <blockquote className="mt-5 text-[19px] leading-relaxed font-medium text-text">
                “{t.quote}”
              </blockquote>
            </div>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-line pt-5">
              <div>
                <p className="font-display text-xl font-extrabold leading-tight">{t.company}</p>
                <p className="text-sm font-semibold text-muted">{t.name} · {t.role}</p>
              </div>
              <Link
                href={`/work/${t.projectSlug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink px-3.5 py-1.5 text-sm font-bold text-text transition hover:border-brand hover:text-brand"
              >
                See project
                <Icon name="arrowRight" className="size-3.5" />
              </Link>
            </div>
          </li>
        ))}
      </ul>

      {/* Conversion CTA strip */}
      <div className="mt-8 flex flex-col justify-between gap-5 rounded-[26px] bg-brand p-7 text-white sm:flex-row sm:items-center sm:px-9">
        <div>
          <h3 className="text-[clamp(24px,2.6vw,36px)] leading-tight">Want results like these for your brand?</h3>
          <p className="mt-1.5 text-base font-semibold text-white/90">
            Get a free, no-obligation project plan and transparent quote within 2 hours.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button href="/quote" variant="invert" className="min-h-12 px-6 text-base">
            Get my quote
            <Icon name="arrowRight" className="size-4" />
          </Button>
          <Button
            href={whatsappLink('Hi 1000X, I read your client stories and want to discuss a project.')}
            target="_blank"
            rel="noopener"
            className="min-h-12 border-white/45 px-5 text-base text-white hover:border-white"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}
