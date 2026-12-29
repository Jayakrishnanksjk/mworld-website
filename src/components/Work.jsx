import { useState } from 'react'
import Button from './Button.jsx'
import Devices from './Devices.jsx'
import { Icon } from './Icons.jsx'
import { projects } from '../data/projects.js'
import { Link } from '../hooks/useRouter.jsx'

const isLiveProject = (p) => Boolean(p.link?.href.startsWith('https://')) || p.slug === 'grabzo'

const filterProjects = (f) =>
  projects.filter((p) => {
    if (f === 'Live') return isLiveProject(p)
    if (f === 'Apps') return p.made.toLowerCase().includes('app')
    if (f === 'Concepts') return p.made.toLowerCase().includes('concept')
    return true
  })

const FILTERS = ['All', 'Live', 'Apps', 'Concepts'].map((label) => ({
  label,
  count: filterProjects(label).length,
}))

/**
 * Modern editorial bento portfolio: an interactive studio spotlight paired with
 * an asymmetric full-bleed bento grid and instant category filtering.
 */
export default function Work({ showAll = false }) {
  const [filter, setFilter] = useState('All')
  const [selectedSlug, setSelectedSlug] = useState(projects[2]?.slug ?? projects[0].slug)

  const filtered = filterProjects(filter)
  const activeIndex = Math.max(0, filtered.findIndex((p) => p.slug === selectedSlug))
  const current = filtered[activeIndex] ?? filtered[0] ?? projects[0]

  const step = (dir) => {
    const nextIdx = (activeIndex + dir + filtered.length) % filtered.length
    setSelectedSlug(filtered[nextIdx].slug)
  }

  // On Home Page show 5 cards in an asymmetric 2 + 3 bento grid; on /work show all.
  const gridProjects = showAll ? filtered : filtered.slice(0, 5)

  return (
    <section id="work" className="wrap pt-[clamp(72px,9vw,132px)]">
      {/* Modern editorial header */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3.5 py-1 text-xs font-extrabold tracking-widest text-brand uppercase">
            <span className="size-1.5 rounded-full bg-brand" />
            Our work · Selected portfolio
          </span>
          <h2 className="section-title mt-3.5 max-w-[14ch]">
            Crafted for brands that{' '}
            <span className="text-brand">stand out.</span>
          </h2>
        </div>

        {/* Sleek segmented filter pills with counts */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-line bg-surface p-1.5"
        >
          {FILTERS.map(({ label, count }) => {
            const on = filter === label
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setFilter(label)
                  const nextList = filterProjects(label)
                  if (nextList[0]) setSelectedSlug(nextList[0].slug)
                }}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 text-sm font-bold transition ${
                  on
                    ? 'bg-action text-white shadow-[0_6px_18px_rgba(29,102,207,.35)]'
                    : 'text-muted hover:text-text'
                }`}
              >
                <span>{label}</span>
                <span className={`text-xs ${on ? 'text-white/80' : 'text-muted/70'}`}>{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Featured Interactive Studio Stage */}
      <div className="relative mt-9 overflow-hidden rounded-[32px] border border-line bg-surface shadow-[0_32px_80px_rgba(4,12,30,.22)]">
        {/* Top quick-switch strip */}
        <div className="flex items-center justify-between gap-4 border-b border-line bg-ink/50 px-5 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filtered.slice(0, 6).map((p) => {
              const on = p.slug === current.slug
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setSelectedSlug(p.slug)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                    on
                      ? 'bg-text text-ink'
                      : 'text-muted hover:bg-surface hover:text-text'
                  }`}
                >
                  <span className="size-2 rounded-full" style={{ backgroundColor: p.colour }} />
                  {p.tab ?? p.name}
                </button>
              )
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <span className="mr-1.5 hidden font-display text-sm font-extrabold tabular-nums text-muted sm:inline">
              {String(activeIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => step(-1)}
              className="grid size-8 place-items-center rounded-full border border-line bg-ink text-text transition hover:border-brand hover:text-brand"
            >
              <Icon name="arrowLeft" className="size-3.5" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => step(1)}
              className="grid size-8 place-items-center rounded-full border border-line bg-ink text-text transition hover:border-brand hover:text-brand"
            >
              <Icon name="arrowRight" className="size-3.5" />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,.88fr)_minmax(0,1.12fr)]">
          {/* Left: Editorial story */}
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-11">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                {isLiveProject(current) ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10b981]/18 px-3 py-1 text-xs font-extrabold text-[#10b981] uppercase">
                    <i className="size-1.5 rounded-full bg-[#10b981]" />
                    Live Project
                  </span>
                ) : (
                  <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-extrabold text-brand uppercase">
                    Concept Showcase
                  </span>
                )}
                <span className="text-xs font-bold tracking-wide text-muted uppercase">{current.industry}</span>
              </div>

              <h3 className="mt-5 text-[clamp(36px,4.2vw,58px)] leading-[.95] tracking-[-0.025em]">
                {current.name}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-muted">{current.text}</p>

              {current.features?.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {current.features.map((feat) => (
                    <li
                      key={feat}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink/80 px-3 py-1 text-xs font-bold text-text"
                    >
                      <Icon name="check" className="size-3.5 text-brand" />
                      {feat}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-6 border-t border-line">
              <Button href={`/work/${current.slug}`} variant="primary" className="min-h-12 px-5 text-base">
                Explore case study
                <Icon name="arrowRight" className="size-4" />
              </Button>
              {current.link && (
                <Button href={current.link.href} target="_blank" rel="noopener" className="min-h-12 px-5 text-base">
                  Visit live ↗
                </Button>
              )}
            </div>
          </div>

          {/* Right: Ambient studio device showcase */}
          <div
            className="relative flex min-h-[300px] items-center justify-center overflow-hidden p-6 transition-colors duration-500 sm:min-h-[400px] sm:p-10"
            style={{ backgroundColor: current.colour }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.22),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(0,0,0,.32),transparent_55%)]"
            />
            <div className="relative w-full max-w-[600px]">
              <Devices key={current.slug} project={current} playing active onTake={() => {}} />
            </div>
          </div>
        </div>
      </div>

      {/* Modern Asymmetric Bento Grid (2 wide cinematic cards + 3 crisp editorial cards on Home; all on /work) */}
      <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
        {gridProjects.map((p, idx) => {
          const thumb = p.web?.src ?? p.phones[1]?.src ?? p.phones[0]?.src
          const isWide = !showAll ? idx < 2 : idx % 5 < 2
          const isActive = p.slug === current.slug
          const live = isLiveProject(p)

          return (
            <li
              key={p.slug}
              className={`group relative overflow-hidden rounded-[26px] border transition duration-300 hover:-translate-y-1 ${
                isWide ? 'md:col-span-3 lg:col-span-6' : 'md:col-span-2 lg:col-span-4'
              } ${
                isActive ? 'border-brand shadow-[0_18px_46px_rgba(47,128,237,.22)]' : 'border-line hover:border-brand/60'
              }`}
              style={{ backgroundColor: p.colour }}
            >
              {/* Full-bleed visual canvas */}
              <div className={`relative w-full overflow-hidden ${isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
                <img
                  src={thumb}
                  alt={p.name}
                  loading="lazy"
                  className="size-full object-cover object-top transition duration-700 ease-soft group-hover:scale-106"
                />
                {/* Rich dark bottom gradient scrim for effortless legibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050C1B]/95 via-[#050C1B]/35 to-transparent" />

                {/* Top frosted glass pills */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050C1B]/65 px-3 py-1 text-[11px] font-extrabold text-white backdrop-blur-md">
                    {live && <i className="size-1.5 rounded-full bg-[#10b981]" />}
                    {live ? 'Live' : p.made}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedSlug(p.slug)}
                    className={`rounded-full border px-3 py-1 text-[11px] font-extrabold backdrop-blur-md transition ${
                      isActive
                        ? 'border-brand bg-brand text-white'
                        : 'border-white/20 bg-[#050C1B]/65 text-white/90 hover:border-white hover:bg-white hover:text-[#050C1B]'
                    }`}
                  >
                    {isActive ? 'In spotlight' : 'Preview'}
                  </button>
                </div>

                {/* Bottom overlay content */}
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
                  <div className="min-w-0">
                    <p className="text-[11px] font-extrabold tracking-widest text-white/75 uppercase">
                      {p.industry}
                    </p>
                    <h3 className={`mt-1 leading-tight text-white ${isWide ? 'text-3xl' : 'text-2xl'}`}>
                      <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0">
                        {p.name}
                      </Link>
                    </h3>
                    {isWide && (
                      <p className="mt-1.5 line-clamp-1 max-w-[44ch] text-sm font-medium text-white/80">
                        {p.text}
                      </p>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition duration-300 group-hover:border-brand group-hover:bg-brand"
                  >
                    <Icon name="arrowRight" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      {/* Modern bottom portfolio CTA strip (Home Page) */}
      {!showAll && (
        <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-[26px] border border-line bg-surface px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-lg font-extrabold text-text">
              Explore all {projects.length} live projects &amp; design concepts
            </p>
            <p className="text-sm font-semibold text-muted">
              Every project includes desktop &amp; mobile screens, architecture highlights, and live links.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href="/work" variant="primary" className="min-h-12 px-6 text-base">
              View full portfolio
              <Icon name="arrowRight" className="size-4" />
            </Button>
            <Button href="/work#templates" className="min-h-12 px-5 text-base">
              Try live templates
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}
