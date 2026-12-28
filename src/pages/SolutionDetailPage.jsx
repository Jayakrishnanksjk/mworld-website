import NotFoundPage from './NotFoundPage.jsx'
import Button from '../components/Button.jsx'
import Drawing, { groundOf } from '../components/Drawing.jsx'
import Questions from '../components/Questions.jsx'
import Quote from '../components/Quote.jsx'
import Steps from '../components/Steps.jsx'
import { WhatsAppIcon } from '../components/Icons.jsx'
import { price, readyIn } from '../data/offer.js'
import { getProjectBySlug } from '../data/projects.js'
import { getSolutionBySlug, solutions } from '../data/solutions.js'
import { whatsappLink } from '../data/site.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

export default function SolutionDetailPage({ slug }) {
  const solution = getSolutionBySlug(slug)
  return solution ? <Solution s={solution} /> : <NotFoundPage />
}

function Solution({ s }) {
  const project = s.project && getProjectBySlug(s.project)
  const { ground, ink } = groundOf(s)
  const solid = ink.toLowerCase() === '#ffffff' ? 'bg-white border-white! text-[#081a3a] hover:bg-white/85' : 'bg-[#081a3a] border-[#081a3a]! text-white hover:bg-[#0f2a58]'
  usePageMeta(`${s.name} | 1000X`, s.summary)

  return (
    <>
      <section style={{ backgroundColor: ground, color: ink }} className="overflow-clip py-[clamp(44px,5.6vw,88px)]">
      <div className="wrap grid gap-x-[clamp(32px,6vw,96px)] gap-y-11 lg:min-h-[540px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div>
          <h1 className="text-[clamp(52px,7.4vw,112px)] leading-[.94]">{s.name}</h1>
          <p className="mt-6 max-w-[34ch] text-[clamp(21px,2vw,27px)] leading-snug font-bold">{s.tagline}</p>
          <p className="mt-4 max-w-[46ch] text-[20px] leading-normal">{s.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/quote?topic=${encodeURIComponent(s.topic)}`} className={`min-h-[56px] px-7 ${solid}`}>Get a quote</Button>
            <Button href={whatsappLink(`Hi 1000X, I’d like to know more about this: ${s.name}.`)} target="_blank" rel="noopener"><WhatsAppIcon />Ask on WhatsApp</Button>
          </div>
          {s.slug === 'website-development' && (
            <p className="mt-6 text-[19px] font-bold">From {price}, ready in {readyIn}. <Link href="/pricing" className="underline decoration-2 underline-offset-6">See what you get</Link></p>
          )}
        </div>
        <div>
          <Drawing solution={s} />
          {project && <p className="mt-5 text-lg">{project.name}, one of our projects. <Link href={`/work/${project.slug}`} className="font-bold underline underline-offset-4">See it</Link></p>}
        </div>
      </div>
      </section>

      <Steps key={s.slug} title="How it works" steps={s.steps} />

      <section className="wrap pt-[clamp(64px,8vw,120px)]">
        <h2 className="section-title">What you get</h2>
        <dl className="mt-[clamp(28px,4vw,56px)] grid gap-x-[clamp(32px,5vw,80px)] sm:grid-cols-2">
          {s.capabilities.map((c) => (
            <div key={c.title} className="border-t border-line py-7">
              <dt className="font-display text-[clamp(26px,2.4vw,34px)] leading-tight font-extrabold tracking-[-.02em]">{c.title}</dt>
              <dd className="mt-2 max-w-[42ch] text-[19px] leading-normal text-muted">{c.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[60ch] text-[21px] leading-normal"><b>Made for: </b>{s.useCases.map((u, i) => (i ? u[0].toLowerCase() + u.slice(1) : u)).join(', ')}.</p>
      </section>

      <Questions key={`q-${s.slug}`} questions={s.faqs} />

      <section className="wrap pt-[clamp(64px,8vw,120px)]">
        <h2 className="text-[clamp(30px,3.4vw,48px)]">We also build</h2>
        <ul className="mt-5 flex flex-wrap gap-x-9 gap-y-2 text-[clamp(20px,1.8vw,24px)] font-bold">
          {solutions.filter((o) => o !== s).map((o) => (
            <li key={o.slug}><Link href={`/solutions/${o.slug}`} className="inline-block py-1.5 underline decoration-line decoration-2 underline-offset-6 transition-colors hover:decoration-brand">{o.name}</Link></li>
          ))}
        </ul>
      </section>
      <Quote topic={s.topic} />
    </>
  )
}
