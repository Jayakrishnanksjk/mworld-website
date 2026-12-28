import Builds from '../components/Builds.jsx'
import Extras from '../components/Extras.jsx'
import Found from '../components/Found.jsx'
import PageTitle from '../components/PageTitle.jsx'
import Quote from '../components/Quote.jsx'
import Reasons from '../components/Reasons.jsx'
import Services from '../components/Services.jsx'
import { tools } from '../data/solutions.js'
import { usePageMeta } from '../hooks/useRouter.jsx'

export default function SolutionsPage() {
  usePageMeta('What we build | 1000X', 'Websites, online stores and mobile apps, with group shopping, delivery, payments and billing when you need them.')

  return (
    <>
      <PageTitle title="What we build">Start with a website. Add a store, an app or a delivery team when you’re ready.</PageTitle>
      <Builds />
      <Extras />
      <Services title="How it comes together" />
      <Found />
      <Reasons />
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
