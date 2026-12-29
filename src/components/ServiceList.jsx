import { useState } from 'react'
import Button from './Button.jsx'
import Drawing, { groundOf } from './Drawing.jsx'
import { Icon } from './Icons.jsx'
import { services } from '../data/home.js'
import { getProjectBySlug } from '../data/projects.js'
import { getSolutionBySlug } from '../data/solutions.js'
import { Link } from '../hooks/useRouter.jsx'

const list = services.map(getSolutionBySlug)

const SERVICE_ICONS = {
  'website-development': 'bolt',
  ecommerce: 'store',
  'app-development': 'screen',
  'custom-software': 'server',
  'ui-ux-design': 'brush',
}

/** A website fills the panel and runs off its edge. Apps and drawings stand in the middle. */
function Preview({ solution }) {
  const web = solution.project && getProjectBySlug(solution.project).web
  return web ? (
    <img
      {...web}
      alt={`${solution.name} example`}
      sizes="760px"
      width="1280"
      height="800"
      loading="lazy"
      className="appear absolute top-[12%] left-[8%] h-[88%] w-[92%] rounded-tl-lg object-cover object-left-top shadow-[0_20px_50px_rgba(4,11,25,0.45)]"
    />
  ) : (
    <Drawing solution={solution} className="appear" />
  )
}

/**
 * Interactive master-detail service showcase.
 * Users select any service (click/tap/keyboard) to inspect its preview,
 * key deliverables, and jump straight to the detail page or a pre-filled quote.
 */
export default function ServiceList({ title }) {
  const [shown, setShown] = useState(0)
  const active = list[shown]

  return (
    <section className={`bg-foot text-white ${title ? 'mt-[clamp(72px,9vw,136px)] py-[clamp(64px,8vw,120px)]' : 'py-[clamp(40px,5vw,80px)]'}`}>
      <div className="wrap">
        {title && (
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <h2 className="section-title max-w-[16ch]">{title}</h2>
              <p className="mt-4 max-w-[50ch] text-[19px] leading-snug text-foot-muted">
                Select a service to see what’s included, or open the full guide.
              </p>
            </div>
            <Link
              href="/solutions"
              className="inline-flex min-h-11 items-center gap-2 text-[17px] font-bold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              All services
              <Icon name="arrowRight" className="size-4" />
            </Link>
          </div>
        )}

        <div className={`grid items-start gap-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-8 ${title ? 'mt-[clamp(28px,4vw,48px)]' : ''}`}>
          {/* Left: clear selectable service tabs */}
          <div role="tablist" aria-label="Services we build" className="grid gap-2.5">
            {list.map((s, i) => {
              const isSelected = shown === i
              return (
                <button
                  key={s.slug}
                  id={`service-tab-${s.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`service-panel-${s.slug}`}
                  onClick={() => setShown(i)}
                  className={`group flex w-full items-start gap-4 rounded-lg border px-4 py-4 text-left transition-all duration-200 sm:px-5 sm:py-5 ${
                    isSelected
                      ? 'border-brand bg-white/[0.09] shadow-[inset_4px_0_0_0_var(--color-brand)]'
                      : 'border-white/12 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05]'
                  }`}
                >
                  <span
                    className={`mt-0.5 grid size-10 shrink-0 place-items-center rounded-md transition-colors ${
                      isSelected ? 'bg-brand text-white' : 'bg-white/10 text-white/80 group-hover:bg-white/15 group-hover:text-white'
                    }`}
                  >
                    <Icon name={SERVICE_ICONS[s.slug] ?? 'bolt'} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-display text-[clamp(22px,2vw,28px)] leading-tight font-extrabold tracking-[-.01em] text-white">
                        {s.name}
                      </span>
                      <Icon
                        name="arrowRight"
                        className={`size-5 shrink-0 transition-transform duration-200 ${
                          isSelected ? 'translate-x-0.5 text-brand' : 'text-white/40 group-hover:translate-x-0.5 group-hover:text-white/80'
                        }`}
                      />
                    </span>
                    <span className={`mt-1 block text-[16px] leading-snug ${isSelected ? 'text-white/85' : 'text-foot-muted'}`}>
                      {s.tagline}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right: active service spotlight panel (visible on all screen sizes) */}
          <div
            id={`service-panel-${active.slug}`}
            role="tabpanel"
            aria-labelledby={`service-tab-${active.slug}`}
            className="overflow-hidden rounded-lg border border-white/15 bg-white/[0.04]"
          >
            <div
              style={{ backgroundColor: groundOf(active).ground }}
              className="relative grid h-[250px] items-center justify-items-center overflow-clip p-6 transition-colors duration-500 sm:h-[320px] sm:p-8"
            >
              <Preview key={active.slug} solution={active} />
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-display text-[clamp(26px,2.4vw,34px)] leading-tight font-extrabold tracking-[-.01em] text-white">
                {active.headline}
              </h3>
              <p className="mt-2.5 text-[17px] leading-relaxed text-foot-muted">
                {active.summary}
              </p>

              <ul className="mt-5 grid gap-3 border-t border-white/12 pt-5 sm:grid-cols-2">
                {active.capabilities.map((cap) => (
                  <li key={cap.title} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/25 text-brand">
                      <Icon name="check" className="size-3.5" />
                    </span>
                    <span className="text-[15px] leading-snug">
                      <strong className="block font-bold text-white">{cap.title}</strong>
                      <span className="text-foot-muted">{cap.text}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  href={`/solutions/${active.slug}`}
                  variant="primary"
                  className="min-h-12 px-5 text-[17px]"
                >
                  Explore {active.shortName}
                  <Icon name="arrowRight" className="size-4" />
                </Button>
                <Button
                  href={`/quote?topic=${encodeURIComponent(active.topic)}`}
                  variant="outline"
                  className="min-h-12 border-white/35 px-5 text-[17px] text-white hover:border-white"
                >
                  Get a quote
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
