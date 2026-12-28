import { useState } from 'react'
import Work from '../components/Work.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Quote from '../components/Quote.jsx'
import { Icon } from '../components/Icons.jsx'
import { projects } from '../data/projects.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

const FILTERS = ['All', 'Live Projects', 'Mobile Apps', 'Design Concepts']

export default function WorkPage() {
  const [filter, setFilter] = useState('All')

  usePageMeta(
    'Our Work & Client References | 1000X',
    'Browse websites, mobile apps, e-commerce platforms, and interactive design concepts crafted by 1000X for clients across Kerala and India.',
  )

  const filtered = projects.filter((p) => {
    if (filter === 'Live Projects') return Boolean(p.link?.href.startsWith('https://')) || p.slug === 'grabzo'
    if (filter === 'Mobile Apps') return p.made.toLowerCase().includes('app')
    if (filter === 'Design Concepts') return p.made.toLowerCase().includes('concept')
    return true
  })

  return (
    <>
      <section className="border-b border-line bg-surface/65 py-14 lg:py-20">
        <div className="wrap">
          <p className="text-sm font-extrabold tracking-widest text-brand uppercase">Portfolio &amp; References</p>
          <h1 className="section-title mt-3 max-w-[16ch]">Real projects, real businesses</h1>
          <p className="mt-5 max-w-[54ch] text-xl text-muted">
            From live grocery and fleet apps to hospitality, jewellery, maritime, and supermarket storefronts — inspect every project up close.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full border-2 px-5 py-2 text-base font-bold transition ${
                  filter === f ? 'border-action bg-action text-white' : 'border-line bg-ink text-text hover:border-brand'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable case study cards */}
      <section className="wrap py-14 lg:py-20">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const thumb = p.web?.src ?? p.phones[1]?.src ?? p.phones[0]?.src
            return (
              <li key={p.slug} className="group flex flex-col overflow-hidden rounded-[26px] border border-line bg-surface transition hover:-translate-y-0.5 hover:border-brand">
                <Link href={`/work/${p.slug}`} className="block aspect-[16/10] overflow-hidden bg-ink" style={{ backgroundColor: p.colour }}>
                  <img
                    src={thumb}
                    alt={p.name}
                    loading="lazy"
                    className="size-full object-cover object-top transition duration-500 group-hover:scale-103"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                      <span className="text-brand uppercase">{p.industry}</span>
                      <span className="rounded-full border border-line bg-ink px-2.5 py-0.5 text-muted">{p.made}</span>
                    </div>
                    <h2 className="mt-3 text-3xl">
                      <Link href={`/work/${p.slug}`} className="group-hover:text-brand">{p.name}</Link>
                    </h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                    <Link href={`/work/${p.slug}`} className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand">
                      Read case study
                      <Icon name="arrowRight" className="size-4" />
                    </Link>
                    {p.link && (
                      <a href={p.link.href} target="_blank" rel="noopener" className="text-sm font-bold text-muted hover:text-text">
                        Open live ↗
                      </a>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <Work />
      <Testimonials />
      <Quote />
    </>
  )
}
