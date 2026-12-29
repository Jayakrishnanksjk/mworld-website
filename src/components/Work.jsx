import { useState } from 'react'
import ProjectCard from './ProjectCard.jsx'
import { isConcept, projects } from '../data/projects.js'

const has = (words) => (p) => words.some((w) => p.industry.toLowerCase().includes(w))
const FILTERS = [
  ['All', () => true],
  ['Live work', (p) => !isConcept(p)],
  ['Apps', (p) => p.made.toLowerCase().includes('app')],
  ['Shops', has(['grocery', 'retail', 'jewellery', 'supermarket'])],
  ['Hotels and food', has(['hotel', 'restaurant', 'coffee'])],
  ['Design concepts', isConcept],
]

/** Every project, live work first, with filters. */
export default function Work() {
  const [filter, setFilter] = useState(0)
  const list = projects.filter(FILTERS[filter][1])

  return (
    <section className="wrap pt-[clamp(44px,6vw,88px)]">
      <h1 className="section-title max-w-[14ch]">Our work</h1>
      <p className="mt-6 max-w-[52ch] text-[clamp(19px,1.7vw,23px)] leading-normal text-muted">
        Apps and websites that customers use every day, and design concepts that show how we think. Each one says which it is.
      </p>
      <div role="group" aria-label="Show" className="mt-9 flex flex-wrap gap-2">
        {FILTERS.map(([label], i) => (
          <button
            key={label}
            type="button"
            aria-pressed={filter === i}
            onClick={() => setFilter(i)}
            className="min-h-11 rounded-md border border-field-border px-4 text-[17px] font-bold transition-colors hover:border-text aria-pressed:border-action aria-pressed:bg-action aria-pressed:text-white"
          >
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">{list.length} projects</p>
      <ul className="mt-[clamp(28px,3.4vw,48px)] grid gap-x-[clamp(24px,2.6vw,40px)] gap-y-[clamp(44px,5vw,80px)] md:grid-cols-2">
        {list.map((p, i) => {
          const full = i === 0 && list.length % 2 === 1
          return (
            <li key={p.slug} className={full ? 'md:col-span-2' : ''}>
              <ProjectCard project={p} as="h2" first={i === 0} text={p.text} shape={full ? 'aspect-[8/5] md:aspect-[16/7]' : 'aspect-[8/5]'} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}
