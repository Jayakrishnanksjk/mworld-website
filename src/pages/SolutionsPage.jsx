import Extras from '../components/Extras.jsx'
import PageTitle from '../components/PageTitle.jsx'
import Quote from '../components/Quote.jsx'
import ServiceList from '../components/ServiceList.jsx'
import Services from '../components/Services.jsx'
import { tools } from '../data/solutions.js'
import { usePageMeta } from '../hooks/useRouter.jsx'

export default function SolutionsPage() {
  usePageMeta('Services | 1000X', 'Website design, online stores, mobile apps, custom software and UI/UX design, for growing businesses, established companies and startups.')

  return (
    <>
      <PageTitle title="Services">Pick the part you need now. Whatever comes next can be added to it later, by the same people.</PageTitle>
      <h2 className="sr-only">What we do</h2>
      <ServiceList />
      <Services title="How it comes together" />
      <Extras />
      <section className="wrap grid gap-x-[clamp(32px,5vw,80px)] gap-y-8 pt-[clamp(72px,9vw,136px)] lg:grid-cols-[minmax(0,.62fr)_minmax(0,1fr)]">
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
      <Quote title="Not sure which one you need?" text="Tell us what’s slowing the business down. We’ll tell you what we’d do first, and what can wait." />
    </>
  )
}
