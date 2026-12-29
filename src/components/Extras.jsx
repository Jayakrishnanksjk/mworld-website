import { useState } from 'react'
import Drawing, { groundOf } from './Drawing.jsx'
import { solutions } from '../data/solutions.js'
import { Link } from '../hooks/useRouter.jsx'

const extras = ['group-shopping', 'multi-shop', 'delivery-app', 'integrations'].map((slug) => solutions.find((s) => s.slug === slug))

/** Four things a shop can add. Picking one opens it, and the whole section takes its colour. */
export default function Extras() {
  const [open, setOpen] = useState(0)

  return (
    <section
      style={{ backgroundColor: groundOf(extras[open]).ground }}
      className="mt-[clamp(64px,8vw,120px)] py-[clamp(56px,7vw,112px)] text-[#081a3a] transition-colors duration-500"
    >
      <div className="wrap">
        <h2 className="section-title max-w-[15ch]">Add-ons for shops that sell every day</h2>
        <div className="mt-[clamp(28px,4vw,56px)] grid gap-x-[clamp(32px,6vw,96px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <ul className="border-t-2 border-current/20">
            {extras.map((s, i) => {
              const on = open === i
              return (
                <li key={s.slug} className="border-b-2 border-current/20">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`extra-${s.slug}`}
                      onClick={() => setOpen(i)}
                      className={`w-full py-5 text-left text-[clamp(30px,3.4vw,48px)] leading-[1.05] font-extrabold tracking-[-.02em] outline-current transition-opacity ${on ? '' : 'opacity-70 hover:opacity-100'}`}
                    >
                      {s.name}
                    </button>
                  </h3>
                  <div id={`extra-${s.slug}`} hidden={!on} className="pb-8">
                    <p className="max-w-[40ch] text-[clamp(19px,1.6vw,22px)] leading-normal">{s.summary}</p>
                    <Link href={`/solutions/${s.slug}`} className="mt-4 inline-flex min-h-11 items-center text-xl font-bold underline decoration-2 underline-offset-6 outline-current">See how it works</Link>
                    <Drawing solution={s} className="mt-6 lg:hidden" />
                  </div>
                </li>
              )
            })}
          </ul>
          <Drawing key={open} solution={extras[open]} className="max-lg:hidden lg:min-h-[540px]" />
        </div>
      </div>
    </section>
  )
}
