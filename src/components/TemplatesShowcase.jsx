import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import { Icon } from './Icons.jsx'
import { designTemplates } from '../data/templates.js'
import { nextOpenDays, showDate } from '../data/booking.js'
import { readyIn } from '../data/offer.js'
import { Link } from '../hooks/useRouter.jsx'

const CATEGORIES = [
  { id: 'All', label: 'All', icon: 'spark' },
  { id: 'Supermarkets & E-Commerce', label: 'Supermarkets', icon: 'store' },
  { id: 'Standard Business', label: 'Business', icon: 'screen' },
  { id: 'Cinematic Luxury', label: 'Luxury', icon: 'brush' },
  { id: 'Retail & F&B', label: 'Retail & F&B', icon: 'card' },
]

const more = 'inline-flex min-h-11 items-center text-[18px] font-bold underline decoration-2 underline-offset-6 outline-white hover:decoration-4'
const INCLUDED = ['Your logo, photos and colours', 'Set up for Google', 'WhatsApp and UPI ready']

/** The second way to work with us: a ready template, finished live with a developer. */
export function LiveBuild() {
  // This page loads on demand, so a link to #live-build has to be followed once it's here.
  const root = useRef(null)
  useEffect(() => {
    if (window.location.hash === '#live-build') root.current.scrollIntoView({ behavior: 'instant' })
  }, [])

  const days = nextOpenDays(4)
  const steps = [
    {
      title: 'Pick a template',
      text: 'Choose the one closest to your business. You can change the colours, photos and words.',
      extra: <Link href="/templates" className={more}>See the templates</Link>,
    },
    {
      title: 'Choose a free slot',
      text: 'Check the calendar and take a day that suits you.',
      extra: (
        <ul aria-label="Next open days" className="flex flex-wrap gap-2">
          {days.map((d) => (
            <li key={d}>
              <Link
                href={`/book?date=${d}`}
                aria-label={`Book ${showDate(d)}`}
                className="block w-15 rounded-[12px] bg-white py-2 text-center leading-none text-[#0b2a5c] outline-white transition-transform hover:-translate-y-1"
              >
                <span className="block text-[14px] font-semibold">{showDate(d, { weekday: 'short' })}</span>
                <span className="mt-1 block font-display text-[26px] font-extrabold">{Number(d.slice(8))}</span>
                <span className="mt-1 block text-[14px] font-semibold">{showDate(d, { month: 'short' })}</span>
              </Link>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Build it live with us',
      text: 'Our developer works on your website while you watch. Say what you’d like changed and see it happen.',
      extra: <Link href="/book" className={more}>Book your slot</Link>,
    },
  ]
  const pictures = ['kerala-houseboats', 'supermarket-ecom', 'luxury-villas'].map((s) => designTemplates.find((t) => t.slug === s))

  return (
    <section ref={root} id="live-build" className="wrap mt-[clamp(72px,9vw,132px)] scroll-mt-28">
    <div className="overflow-hidden rounded-lg bg-action text-white">
      <div className="grid items-center gap-x-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
        <div className="p-7 sm:p-10 lg:py-14 lg:pr-0 lg:pl-14">
          <p className="text-[18px] font-bold">Don’t need a design from scratch?</p>
          <h2 className="mt-3 text-[clamp(46px,5.6vw,82px)]">Build your website live with a developer</h2>
          <p className="mt-5 max-w-[46ch] text-[20px] leading-normal">
            Besides custom websites, we also build from ready templates. Pick one, book a slot and we finish it together, live. Ready in {readyIn}.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[17px] font-bold">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-center gap-2"><Icon name="check" className="size-4.5" />{item}</li>
            ))}
          </ul>
          <Button href="/book" variant="invert" className="mt-8 min-h-[58px] border-white! bg-white! px-8 text-[#154fa6]! outline-white hover:bg-[#dbe9fd]!">
            Book your slot
          </Button>
        </div>
        <div aria-hidden="true" className="relative hidden h-full min-h-[420px] lg:block">
          {pictures.map((t, i) => (
            <img
              key={t.slug}
              src={t.previewImg}
              alt=""
              width="1280"
              height="800"
              className={`absolute h-auto w-[86%] rounded-[14px] shadow-[0_24px_60px_rgba(4,12,30,.45)] ${['top-[6%] left-[34%]', 'top-[32%] left-[18%]', 'top-[58%] left-[2%]'][i]}`}
            />
          ))}
        </div>
      </div>

      <div className="relative bg-[#0b2a5c] p-7 sm:p-10 lg:px-14 lg:py-12">
        <h3 className="text-[32px]">How it works</h3>
        <ol className="mt-7 grid gap-x-12 gap-y-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col">
              <span aria-hidden="true" className="font-display text-[56px] leading-none font-extrabold text-[#ffc933]">{i + 1}</span>
              <h4 className="mt-3 font-display text-[28px] leading-tight font-extrabold">{s.title}</h4>
              <p className="mt-2 mb-5 text-[18px] leading-normal">{s.text}</p>
              <div className="mt-auto">{s.extra}</div>
            </li>
          ))}
        </ol>
      </div>
    </div>
    </section>
  )
}

/**
 * One template: its site in a browser window, on a panel tinted with the
 * template's own colour. The preview controls sit under the window, so nothing
 * covers the screenshot.
 */
function TemplateCard({ template: t, onPreview }) {
  return (
    <li className="group flex flex-col overflow-hidden rounded-[22px] border border-line bg-ink transition-[border-color,box-shadow] duration-300 hover:border-brand/60 hover:shadow-[0_24px_56px_rgba(4,12,30,.18)]">
      <div className="px-4 pt-4" style={{ background: `color-mix(in srgb, ${t.accent} 26%, var(--color-surface))` }}>
        <button
          type="button"
          onClick={() => onPreview(t, 'desktop')}
          aria-label={`Open live interactive preview of ${t.name}`}
          className="block w-full overflow-hidden rounded-[10px] bg-ink text-left shadow-[0_14px_30px_-8px_rgba(4,12,30,.45)] transition-transform duration-500 ease-soft group-hover:-translate-y-1"
        >
          <span className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2">
            <span className="flex gap-1.5">
              <i className="size-2.5 rounded-full bg-[#F87171]" />
              <i className="size-2.5 rounded-full bg-[#FBBF24]" />
              <i className="size-2.5 rounded-full bg-[#34D399]" />
            </span>
            <span className="text-[13px] leading-none font-semibold text-muted">{t.domain}</span>
            <span className="flex items-center justify-end gap-1.5 text-[13px] leading-none font-bold">
              <i className="size-2 rounded-full bg-[#22A06B]" />
              Live
            </span>
          </span>
          <img
            src={t.previewImg}
            alt=""
            width="1280"
            height="800"
            loading="lazy"
            className="block aspect-[16/10] h-auto w-full object-cover object-top"
            style={{ backgroundColor: t.bg }}
          />
        </button>

        <div className="flex items-center justify-between gap-3 py-3">
          <button
            type="button"
            onClick={() => onPreview(t, 'desktop')}
            aria-label={`Interactive preview of ${t.name}`}
            className="flex min-h-9 items-center gap-2 text-left text-[15px] leading-tight font-bold underline-offset-4 hover:underline"
          >
            <svg viewBox="0 0 12 14" aria-hidden="true" className="h-3 w-2.5 shrink-0 fill-current">
              <path d="M1 1.6v10.8a1 1 0 0 0 1.5.86l9-5.4a1 1 0 0 0 0-1.72l-9-5.4A1 1 0 0 0 1 1.6Z" />
            </svg>
            Interactive preview
          </button>
          <span className="flex shrink-0 rounded-[10px] bg-ink p-1">
            {['Desktop', 'Mobile'].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => onPreview(t, size.toLowerCase())}
                aria-label={`${size} preview of ${t.name}`}
                className="min-h-9 rounded-[7px] px-2.5 text-[14px] leading-none font-bold transition-colors hover:bg-action hover:text-white"
              >
                {size}
              </button>
            ))}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pt-5 pb-5">
        <h2 className="text-[28px] leading-[1.05]">{t.name}</h2>
        <p className="mt-2 text-[16px] leading-snug font-bold">{t.industry}</p>
        <p className="text-[15px] leading-snug text-muted">{t.category}</p>
        <p className="mt-3 text-[16px] leading-normal text-muted">{t.tagline}</p>

        <ul className="mt-4 mb-5 grid gap-1.5 text-[16px] leading-snug font-semibold">
          {t.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Icon name="check" className="mt-0.5 size-4.5 shrink-0 text-brand" />
              {f}
            </li>
          ))}
        </ul>

        <Link
          href={`/book?template=${t.slug}`}
          aria-label={`Book with this template: ${t.name}`}
          className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-[12px] bg-action px-5 text-[17px] font-bold text-white transition-colors hover:bg-action-deep"
        >
          Book with this template
          <Icon name="arrowRight" className="size-4" />
        </Link>
      </div>
    </li>
  )
}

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

  const openPreview = (template, size) => {
    setViewport(size)
    setPreview(template)
  }

  const q = query.trim().toLowerCase()
  const filtered = designTemplates.filter((t) => {
    if (category !== 'All' && t.category !== category) return false
    if (!q) return true
    return [t.name, t.industry, t.category, t.tagline, ...t.features].some((s) => s.toLowerCase().includes(q))
  })

  return (
    <section id="templates" className="pt-[clamp(48px,6vw,88px)]">
      <div className="wrap">
        <h1 className="text-[clamp(46px,6.4vw,92px)]">Choose your template</h1>
        <p className="mt-5 max-w-[56ch] text-[20px] text-muted">For a live build with our developer. Every one is a working website, so open it, scroll it and try it on a phone before you book.</p>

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
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${on ? 'bg-white text-[#154fa6]' : 'bg-ink text-muted'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Search input + live result count */}
          <div className="flex w-full items-center gap-3 sm:w-auto">
            <label className="relative flex-1 sm:w-[270px]">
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
        <ul className="mt-8 grid gap-x-7 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <TemplateCard key={t.slug} template={t} onPreview={openPreview} />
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
                href={`/book?template=${preview.slug}`}
                onClick={() => setPreview(null)}
                className="rounded-full bg-brand px-4 py-1.5 text-xs font-extrabold text-white transition hover:bg-action"
              >
                Book with this template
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
