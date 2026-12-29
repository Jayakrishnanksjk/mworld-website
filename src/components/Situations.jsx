import { Icon } from './Icons.jsx'
import { situations } from '../data/home.js'
import { Link } from '../hooks/useRouter.jsx'

/** Three concise stage cards so visitors immediately spot where they fit. */
export default function Situations() {
  return (
    <section className="wrap pt-[clamp(64px,8vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="section-title max-w-[16ch]">Which one sounds like you?</h2>
          <p className="mt-3 max-w-[46ch] text-[19px] leading-snug text-muted">
            Pick your stage to jump straight to the right solution.
          </p>
        </div>
      </div>

      <ul className="mt-[clamp(28px,4vw,48px)] grid gap-4 lg:grid-cols-3 lg:gap-5">
        {situations.map((s) => (
          <li key={s.who} className="flex">
            <Link
              href={s.link.href}
              className="group flex w-full flex-col rounded-lg border border-line bg-surface p-[clamp(24px,2.4vw,34px)] transition-all duration-200 hover:border-brand"
            >
              <span className="grid size-11 place-items-center rounded-md bg-brand/14 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Icon name={s.icon} className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-[clamp(26px,2.2vw,32px)] leading-tight font-extrabold tracking-[-.01em]">
                {s.who}
              </h3>
              <p className="mt-2.5 text-[17px] leading-relaxed text-muted">
                {s.summary}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[17px] font-bold text-brand">
                {s.link.label}
                <Icon name="arrowRight" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
