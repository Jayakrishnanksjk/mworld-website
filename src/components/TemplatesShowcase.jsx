import { useEffect, useState } from 'react'
import Button from './Button.jsx'
import { Icon } from './Icons.jsx'
import { designTemplates } from '../data/templates.js'
import { price, readyIn } from '../data/offer.js'
import { Link } from '../hooks/useRouter.jsx'

const CATEGORIES = [
  { id: 'All', label: 'All', icon: 'spark' },
  { id: 'Supermarkets & E-Commerce', label: 'Supermarkets', icon: 'store' },
  { id: 'Standard Business', label: 'Business', icon: 'screen' },
  { id: 'Cinematic Luxury', label: 'Luxury', icon: 'brush' },
  { id: 'Retail & F&B', label: 'Retail & F&B', icon: 'card' },
]

const INCLUDED_PILLS = [
  'Customized with your logo & photos',
  'SEO & 98+ speed built in',
  'WhatsApp & UPI ready',
]

/**
 * Elevated Website Templates gallery featuring real rendered 1280x800 screenshots
 * inside studio browser tiles + an interactive Desktop/Mobile live preview modal.
 */
export default function TemplatesShowcase() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [preview, setPreview] = useState(null)
  const [viewport, setViewport] = useState('desktop')

  useEffect(() => {
    if (!preview) return
    const onKey = (e) => e.key === 'Escape' && setPreview(null)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [preview])

  const q = query.trim().toLowerCase()
  const filtered = designTemplates.filter((t) => {
    if (category !== 'All' && t.category !== category) return false
    if (!q) return true
    return [t.name, t.industry, t.category, t.tagline, ...t.features].some((s) => s.toLowerCase().includes(q))
  })

  return (
    <section id="templates" className="mt-[clamp(72px,9vw,132px)] border-y border-line bg-surface/55 py-[clamp(64px,8vw,112px)]">
      <div className="wrap">
        {/* Section header */}
        <div className="max-w-[780px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3.5 py-1 text-xs font-extrabold tracking-widest text-brand uppercase">
            <span className="size-1.5 rounded-full bg-brand" />
            Website Templates · Ready in {readyIn} · From {price}
          </span>
          <h2 className="section-title mt-3.5 max-w-[16ch]">
            Pick a starting style.{' '}
            <span className="text-brand">Make it yours.</span>
          </h2>
          <p className="mt-3.5 max-w-[56ch] text-lg leading-relaxed text-muted">
            Standard business sites and cinematic brand layouts — every tile below is a real, working website. Click any card to scroll and test it live on desktop or mobile.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-text/90">
            {INCLUDED_PILLS.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <Icon name="check" className="size-4 text-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Dedicated full-width Filter & Search Toolbar (wraps cleanly, zero cropping) */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-line bg-ink/85 p-3 sm:p-3.5">
          <div
            role="tablist"
            aria-label="Filter website templates"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((cat) => {
              const on = category === cat.id
              const count = cat.id === 'All' ? designTemplates.length : designTemplates.filter((t) => t.category === cat.id).length
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setCategory(cat.id)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-sm font-bold whitespace-nowrap transition ${
                    on
                      ? 'border-action bg-action text-white shadow-[0_6px_18px_rgba(29,102,207,.32)]'
                      : 'border-transparent bg-surface/70 text-muted hover:border-line hover:text-text'
                  }`}
                >
                  <Icon name={cat.icon} className="size-4 shrink-0" />
                  <span>{cat.label}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${on ? 'bg-white/20 text-white' : 'bg-ink text-muted'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Search input + live result count */}
          <div className="flex w-full items-center gap-3 sm:w-auto">
            <label className="relative flex-1 sm:w-[240px]">
              <span className="sr-only">Search templates by industry or feature</span>
              <Icon name="search" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search industry or feature…"
                className="h-10 w-full rounded-full border border-line bg-surface pr-9 pl-10 text-sm font-semibold text-text placeholder:text-muted focus:border-brand focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute top-1/2 right-2.5 grid size-6 -translate-y-1/2 place-items-center rounded-full text-xs font-bold text-muted hover:bg-ink hover:text-text"
                >
                  ✕
                </button>
              )}
            </label>
            <span className="hidden shrink-0 text-xs font-bold whitespace-nowrap text-muted sm:inline">
              {filtered.length} of {designTemplates.length}
            </span>
          </div>
        </div>

        {/* Empty state if search has no match */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-[24px] border border-line bg-ink p-10 text-center">
            <p className="text-lg font-extrabold">No templates match “{query}”</p>
            <p className="mt-1.5 text-sm text-muted">Try clearing your search or request a custom layout for your industry.</p>
            <div className="mt-5 flex justify-center gap-3">
              <Button as="button" type="button" onClick={() => { setCategory('All'); setQuery('') }} className="min-h-11 px-5 text-sm">
                Reset filters
              </Button>
              <Button href="/quote" variant="primary" className="min-h-11 px-5 text-sm">
                Request custom design
              </Button>
            </div>
          </div>
        ) : (
        /* Elevated Studio Browser Tiles */
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <li
              key={t.slug}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-line bg-ink shadow-[0_18px_46px_rgba(4,12,30,.12)] transition duration-300 hover:-translate-y-1.5 hover:border-brand/70 hover:shadow-[0_28px_64px_rgba(4,12,30,.24)]"
            >
              {/* Browser top bar */}
              <div className="flex items-center gap-2 border-b border-line bg-surface/80 px-4 py-2.5">
                <div className="flex gap-1.5">
                  <i className="size-2.5 rounded-full bg-[#F87171]/85" />
                  <i className="size-2.5 rounded-full bg-[#FBBF24]/85" />
                  <i className="size-2.5 rounded-full bg-[#34D399]/85" />
                </div>
                <span className="mx-auto flex items-center gap-1.5 rounded-full border border-line bg-ink px-3 py-0.5 text-[11px] font-bold text-muted">
                  <span className="size-1.5 rounded-full" style={{ backgroundColor: t.accent }} />
                  {t.domain}
                </span>
                <span className="rounded-full bg-brand/12 px-2 py-0.5 text-[10px] font-extrabold text-brand uppercase">
                  Live
                </span>
              </div>

              {/* Real rendered 1280x800 live screenshot */}
              <button
                type="button"
                onClick={() => {
                  setViewport('desktop')
                  setPreview(t)
                }}
                className="relative block aspect-[16/10] w-full overflow-hidden text-left"
                style={{ backgroundColor: t.bg }}
                aria-label={`Open live interactive preview of ${t.name}`}
              >
                <img
                  src={t.previewImg}
                  alt={`${t.name} live website preview`}
                  loading="lazy"
                  className="size-full object-cover object-top transition duration-700 ease-soft group-hover:scale-104"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050C1B]/75 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />

                <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#071226] shadow-xl transition duration-300 group-hover:bg-brand group-hover:text-white">
                  ▶ Interactive preview
                </span>
              </button>

              {/* Tile details */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold tracking-wider uppercase">
                    <span className="text-brand">{t.industry}</span>
                    <span className="text-muted">{t.category}</span>
                  </div>
                  <h3 className="mt-2 text-2xl leading-tight">{t.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.tagline}</p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {t.features.map((f) => (
                      <li key={f} className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-bold text-text/90">
                        ✓ {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setViewport('desktop')
                        setPreview(t)
                      }}
                      className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-extrabold text-text transition hover:border-brand hover:text-brand"
                    >
                      Desktop
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setViewport('mobile')
                        setPreview(t)
                      }}
                      className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-extrabold text-text transition hover:border-brand hover:text-brand"
                    >
                      Mobile
                    </button>
                  </div>

                  <Link
                    href={`/quote?topic=${encodeURIComponent(`Template: ${t.name}`)}`}
                    className="inline-flex items-center gap-1 text-sm font-extrabold text-brand hover:underline"
                  >
                    Start with this
                    <Icon name="arrowRight" className="size-3.5" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
        )}

        {/* Custom design banner */}
        <div className="mt-9 flex flex-col items-start justify-between gap-4 rounded-[26px] border border-line bg-ink px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-lg font-extrabold text-text">
              Need a custom layout for your exact industry?
            </p>
            <p className="text-sm font-semibold text-muted">
              Every website is tailored with your brand colours, real photography, SEO, and WhatsApp lead capture — live in {readyIn}.
            </p>
          </div>
          <Button href="/quote?topic=Business%20website" variant="primary" className="min-h-12 shrink-0 px-6 text-base">
            Request custom design
            <Icon name="arrowRight" className="size-4" />
          </Button>
        </div>
      </div>

      {/* Interactive Desktop / Mobile Preview Modal */}
      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Live interactive preview of ${preview.name}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#040B19]/92 p-3 backdrop-blur-md sm:p-5"
          onClick={(e) => e.target === e.currentTarget && setPreview(null)}
        >
          <div className="mx-auto grid w-full max-w-[1320px] grid-cols-[1fr_auto] items-center gap-3 rounded-t-2xl border border-b-0 border-white/15 bg-[#0A162E] px-4 py-3 text-white sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
            <div className="flex min-w-0 items-center gap-3">
              <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: preview.accent }} />
              <div className="min-w-0">
                <p className="truncate font-display text-lg leading-none font-extrabold">{preview.name}</p>
                <p className="truncate text-xs font-semibold text-white/65">{preview.industry} · {preview.domain}</p>
              </div>
            </div>

            <div className="hidden items-center gap-1 rounded-full border border-white/15 bg-black/30 p-1 lg:flex">
              {[
                ['desktop', 'Desktop'],
                ['mobile', 'Mobile'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewport(id)}
                  className={`rounded-full px-3.5 py-1 text-xs font-extrabold transition ${
                    viewport === id ? 'bg-brand text-white' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2">
              <a
                href={preview.href}
                target="_blank"
                rel="noopener"
                className="hidden rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-bold text-white/85 transition hover:border-white hover:text-white sm:inline-flex"
              >
                Full screen ↗
              </a>
              <Link
                href={`/quote?topic=${encodeURIComponent(`Template: ${preview.name}`)}`}
                onClick={() => setPreview(null)}
                className="rounded-full bg-brand px-4 py-1.5 text-xs font-extrabold text-white transition hover:bg-action"
              >
                Start with this design →
              </Link>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setPreview(null)}
                className="grid size-8 place-items-center rounded-full border border-white/20 text-sm font-bold text-white hover:border-white"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1320px] flex-1 items-center justify-center overflow-hidden rounded-b-2xl border border-white/15 bg-[#060E1F] p-2 sm:p-4">
            <iframe
              title={`${preview.name} live preview`}
              src={preview.href}
              className={`h-full rounded-xl border border-white/15 bg-white shadow-2xl transition-all duration-300 ${
                viewport === 'mobile' ? 'w-[390px] max-w-full rounded-[32px] border-[6px] border-[#1A2948]' : 'w-full'
              }`}
            />
          </div>
        </div>
      )}
    </section>
  )
}
