import Button from '../components/Button.jsx'
import SolutionIllustration from '../components/SolutionIllustration.jsx'
import Quote from '../components/Quote.jsx'
import { Icon, WhatsAppIcon } from '../components/Icons.jsx'
import { getSolutionBySlug, solutions } from '../data/solutions.js'
import { whatsappLink } from '../data/site.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

export default function SolutionDetailPage({ slug }) {
  const solution = getSolutionBySlug(slug) ?? solutions[0]
  const others = solutions.filter((s) => s.slug !== solution.slug).slice(0, 3)

  usePageMeta(`${solution.name} | 1000X`, solution.summary)

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-surface/65 py-12 lg:py-18">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-bold text-muted">
            <Link href="/" className="hover:text-text">Home</Link>
            <span>/</span>
            <Link href="/solutions" className="hover:text-text">Solutions</Link>
            <span>/</span>
            <span className="text-brand">{solution.shortName}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-14">
            <div>
              <span className="inline-block rounded-full bg-brand/15 px-3.5 py-1 text-sm font-extrabold text-brand">
                {solution.eyebrow}
              </span>
              <h1 className="section-title mt-4">{solution.name}</h1>
              <p className="mt-5 text-xl leading-relaxed font-semibold text-text/90">{solution.tagline}</p>
              <p className="mt-3 max-w-[54ch] text-lg leading-relaxed text-muted">{solution.summary}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={`/quote?topic=${encodeURIComponent(solution.shortName)}`} variant="primary">
                  Request a quote
                  <Icon name="arrowRight" className="size-5" />
                </Button>
                <Button
                  href={whatsappLink(`Hi 1000X, I’d like a demo and quote for ${solution.name}.`)}
                  target="_blank"
                  rel="noopener"
                >
                  <WhatsAppIcon />
                  Discuss on WhatsApp
                </Button>
              </div>
            </div>

            <div>
              <SolutionIllustration type={solution.illustration} />
            </div>
          </div>

          {/* Metrics strip */}
          <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-3">
            {solution.metrics.map((m) => (
              <div key={m.label} className="rounded-2xl border border-line bg-ink px-6 py-5">
                <dt className="font-display text-4xl font-extrabold text-brand">{m.value}</dt>
                <dd className="mt-1 text-base font-semibold text-muted">{m.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Architecture / How it works */}
      <section className="wrap pt-16 lg:pt-24">
        <p className="text-sm font-extrabold tracking-widest text-brand uppercase">How it works</p>
        <h2 className="section-title mt-3 max-w-[16ch]">Step-by-step flow</h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solution.architecture.map((item) => (
            <li key={item.step} className="rounded-[24px] border border-line bg-surface p-6">
              <span className="font-display text-4xl font-extrabold text-brand">{item.step}</span>
              <h3 className="mt-4 text-2xl leading-snug">{item.title}</h3>
              <p className="mt-2.5 text-base leading-relaxed text-muted">{item.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Capabilities & Use cases */}
      <section className="wrap pt-16 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)]">
          <div>
            <h2 className="text-[clamp(32px,4vw,52px)]">Key capabilities</h2>
            <ul className="mt-7 grid gap-5 sm:grid-cols-2">
              {solution.capabilities.map((cap) => (
                <li key={cap.title} className="rounded-[22px] border border-line bg-surface p-6">
                  <h3 className="text-2xl leading-snug">{cap.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{cap.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-[26px] border border-line bg-surface p-7">
            <h2 className="text-2xl">Ideal for</h2>
            <ul className="mt-5 grid gap-3">
              {solution.useCases.map((u) => (
                <li key={u} className="flex items-start gap-2.5 text-base font-semibold">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-brand" />
                  <span>{u}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-line pt-6">
              <h3 className="text-xl">Common questions</h3>
              <div className="mt-4 space-y-4">
                {solution.faqs.map((f) => (
                  <div key={f.q}>
                    <p className="font-bold leading-snug">{f.q}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related solutions */}
      <section className="wrap pt-16 lg:pt-24">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[clamp(28px,3vw,42px)]">Combine with other 1000X modules</h2>
          <Link href="/solutions" className="font-bold text-brand hover:underline">All solutions →</Link>
        </div>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug} className="rounded-[22px] border border-line bg-surface p-6 transition hover:border-brand">
              <span className="text-xs font-extrabold text-brand uppercase">{o.badge}</span>
              <h3 className="mt-2 text-2xl">{o.name}</h3>
              <p className="mt-2 text-sm text-muted">{o.tagline}</p>
              <Link href={`/solutions/${o.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand">
                Explore {o.shortName}
                <Icon name="arrowRight" className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Quote />
    </>
  )
}
