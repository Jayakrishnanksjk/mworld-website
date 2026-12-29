import { situations } from '../data/home.js'
import { Link } from '../hooks/useRouter.jsx'

/** Three kinds of customer: what brings them here and what we do about it. */
export default function Situations() {
  return (
    <section className="wrap pt-[clamp(72px,9vw,136px)]">
      <h2 className="section-title max-w-[16ch]">Which one sounds like you?</h2>
      <ul className="mt-[clamp(32px,4.4vw,64px)]">
        {situations.map((s) => (
          <li key={s.who} className="grid gap-x-[clamp(28px,4vw,64px)] gap-y-4 border-t border-line py-[clamp(28px,3.4vw,48px)] last:border-b md:grid-cols-[minmax(0,.7fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1.05fr)]">
            <h3 className="max-w-[12ch] text-[clamp(32px,3vw,44px)] leading-[1.02]">{s.who}</h3>
            <p className="max-w-[40ch] text-[19px] leading-normal text-muted">{s.problem}</p>
            <div className="md:col-start-2 lg:col-auto">
              <p className="max-w-[40ch] text-[19px] leading-normal font-semibold">{s.answer}</p>
              <Link href={s.link.href} className="text-link mt-3">{s.link.label}</Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
