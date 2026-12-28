import Drawing from './Drawing.jsx'
import { solutions } from '../data/solutions.js'
import { Link } from '../hooks/useRouter.jsx'

/** Websites, online stores and apps, each beside a picture of one. */
export default function Builds({ title }) {
  const Name = title ? 'h3' : 'h2'
  return (
    <section className={`wrap ${title ? 'pt-[clamp(64px,8vw,120px)]' : ''}`}>
      {title && <h2 className="section-title mb-[clamp(28px,4vw,56px)]">{title}</h2>}
      <ul className="grid gap-y-[clamp(48px,6vw,88px)]">
        {solutions.slice(0, 3).map((s, i) => (
          <li key={s.slug} className="grid gap-x-[clamp(32px,5vw,80px)] gap-y-7 lg:grid-cols-2 lg:items-center">
            <Drawing solution={s} className={`max-sm:min-h-[380px] ${i % 2 ? 'lg:order-2' : ''}`} />
            <div>
              <Name className="text-[clamp(40px,4.8vw,68px)]">{s.name}</Name>
              <p className="mt-5 max-w-[42ch] text-xl leading-normal text-muted">{s.summary}</p>
              <Link href={`/solutions/${s.slug}`} className="mt-5 inline-flex min-h-11 items-center text-xl font-bold underline decoration-brand decoration-2 underline-offset-6">More about {s.shortName.toLowerCase()}</Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
