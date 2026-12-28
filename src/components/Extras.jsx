import { useState } from 'react'
import Drawing from './Drawing.jsx'
import { solutions } from '../data/solutions.js'
import { Link } from '../hooks/useRouter.jsx'

const extras = ['group-shopping', 'multi-shop', 'delivery-app', 'integrations'].map((slug) => solutions.find((s) => s.slug === slug))

/** Four things a shop can add. Picking a name opens it and changes the picture. */
export default function Extras() {
  const [open, setOpen] = useState(0)

  return (
    <section className="wrap pt-[clamp(64px,8vw,120px)]">
      <h2 className="section-title max-w-[15ch]">Tools for shops that sell every day</h2>
      <div className="mt-[clamp(28px,4vw,56px)] grid gap-x-[clamp(32px,5vw,80px)] lg:grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] lg:items-start">
        <ul className="border-t border-line">
          {extras.map((s, i) => {
            const on = open === i
            return (
              <li key={s.slug} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`extra-${s.slug}`}
                    onClick={() => setOpen(i)}
                    className={`w-full py-5 text-left text-[clamp(28px,3vw,42px)] leading-[1.05] font-extrabold tracking-[-.02em] transition-colors ${on ? '' : 'text-muted hover:text-text'}`}
                  >
                    {s.name}
                  </button>
                </h3>
                <div id={`extra-${s.slug}`} hidden={!on} className="pb-7">
                  <p className="max-w-[40ch] text-xl leading-normal text-muted">{s.summary}</p>
                  <Link href={`/solutions/${s.slug}`} className="mt-4 inline-flex min-h-11 items-center font-bold underline decoration-brand decoration-2 underline-offset-6">See how it works</Link>
                  <Drawing solution={s} className="mt-5 lg:hidden" />
                </div>
              </li>
            )
          })}
        </ul>
        <Drawing key={open} solution={extras[open]} className="min-h-[560px] max-lg:hidden lg:sticky lg:top-26" />
      </div>
    </section>
  )
}
