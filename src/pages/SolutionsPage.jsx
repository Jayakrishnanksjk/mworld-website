import Drawing from '../components/Drawing.jsx'
import Extras from '../components/Extras.jsx'
import PageTitle from '../components/PageTitle.jsx'
import Quote from '../components/Quote.jsx'
import { solutions, tools } from '../data/solutions.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

const main = solutions.slice(0, 3)

export default function SolutionsPage() {
  usePageMeta('What we build | 1000X', 'Websites, online stores and mobile apps, with group shopping, delivery, payments and billing when you need them.')

  return (
    <>
      <PageTitle title="What we build">Start with a website. Add a store, an app or a delivery team when you’re ready.</PageTitle>
      <ul className="wrap grid gap-y-[clamp(48px,6vw,88px)]">
        {main.map((s, i) => (
          <li key={s.slug} className="grid gap-x-[clamp(32px,5vw,80px)] gap-y-7 lg:grid-cols-2 lg:items-center">
            <Drawing solution={s} className={`max-sm:min-h-[380px] ${i % 2 ? 'lg:order-2' : ''}`} />
            <div>
              <h2 className="text-[clamp(40px,4.8vw,68px)]">{s.name}</h2>
              <p className="mt-5 max-w-[42ch] text-xl leading-normal text-muted">{s.summary}</p>
              <Link href={`/solutions/${s.slug}`} className="mt-5 inline-flex min-h-11 items-center text-xl font-bold underline decoration-brand decoration-2 underline-offset-6">More about {s.shortName.toLowerCase()}</Link>
            </div>
          </li>
        ))}
      </ul>
      <Extras />
      <section className="wrap grid gap-x-[clamp(32px,5vw,80px)] gap-y-8 pt-[clamp(64px,8vw,120px)] lg:grid-cols-[minmax(0,.62fr)_minmax(0,1fr)]">
        <h2 className="text-[clamp(36px,4.4vw,64px)]">Works with what you already use</h2>
        <dl className="border-t border-line">
          {tools.map((t) => (
            <div key={t.group} className="grid gap-x-8 border-b border-line py-5 sm:grid-cols-[140px_1fr]">
              <dt className="font-bold">{t.group}</dt>
              <dd className="text-[19px] text-muted">{t.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Quote />
    </>
  )
}
