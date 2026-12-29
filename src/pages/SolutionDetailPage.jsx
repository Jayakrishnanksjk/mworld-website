import NotFoundPage from './NotFoundPage.jsx'
import Button from '../components/Button.jsx'
import Drawing, { groundOf } from '../components/Drawing.jsx'
import EcommerceShowcase from '../components/EcommerceShowcase.jsx'
import HostingComparison from '../components/HostingComparison.jsx'
import Found from '../components/Found.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Questions from '../components/Questions.jsx'
import Quote from '../components/Quote.jsx'
import Reasons from '../components/Reasons.jsx'
import Steps from '../components/Steps.jsx'
import { WhatsAppIcon } from '../components/Icons.jsx'
import { price, readyIn } from '../data/offer.js'
import { getProjectBySlug, isConcept } from '../data/projects.js'
import { getSolutionBySlug, solutions } from '../data/solutions.js'
import { whatsappLink } from '../data/site.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

// What the main button says, and the heading over the form at the end.
const asks = {
  'website-development': ['Plan your website', 'Let’s plan your website'],
  ecommerce: ['Plan your store', 'Let’s plan your store'],
  'app-development': ['Plan your app', 'Let’s plan your app'],
  'custom-software': ['Discuss your project', 'Show us how the work runs today'],
  'ui-ux-design': ['Discuss your design', 'Tell us what isn’t working'],
}
const usualAsk = ['Ask about this', 'Ask us about this']

// Sections that only make sense for one service.
const more = {
  'website-development': <><Reasons /><Found /></>,
  ecommerce: <><EcommerceShowcase /><HostingComparison /></>,
}

export default function SolutionDetailPage({ slug }) {
  const solution = getSolutionBySlug(slug)
  return solution ? <Solution s={solution} /> : <NotFoundPage />
}

function Solution({ s }) {
  const { ground, ink } = groundOf(s)
  const [button, heading] = asks[s.slug] ?? usualAsk
  const related = s.related.map(getProjectBySlug)
  const solid = parseInt(ink.slice(1, 3), 16) > 128 ? 'bg-white border-white! text-[#081a3a] hover:bg-white/85' : 'bg-[#081a3a] border-[#081a3a]! text-white hover:bg-[#0f2a58]'
  usePageMeta(`${s.name} | 1000X`, s.summary)

  return (
    <>
      <section style={{ backgroundColor: ground, color: ink }} className="overflow-clip pt-6 pb-[clamp(44px,5.6vw,88px)]">
        <nav aria-label="Breadcrumb" className="wrap text-[17px]">
          <Link href="/solutions" className="inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-5 outline-current">All services</Link>
        </nav>
        <div className="wrap mt-[clamp(16px,2.4vw,36px)] grid gap-x-[clamp(32px,6vw,96px)] gap-y-11 lg:min-h-[480px] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <h1>
              <span className="block font-sans text-[21px] leading-snug font-bold tracking-normal">{s.name}</span>
              <span className="mt-3 block text-[clamp(48px,6.6vw,100px)] leading-[.94]">{s.headline}</span>
            </h1>
            <p className="mt-6 max-w-[46ch] text-[clamp(19px,1.55vw,22px)] leading-normal">{s.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/quote?topic=${encodeURIComponent(s.topic)}`} className={`min-h-14 px-7 ${solid}`}>{button}</Button>
              <Button href={whatsappLink(`Hi 1000X, I’d like to know more about this: ${s.name}.`)} target="_blank" rel="noopener"><WhatsAppIcon />Ask on WhatsApp</Button>
            </div>
            {s.slug === 'website-development' && (
              <p className="mt-6 text-[19px] font-semibold">From {price} plus GST, ready in {readyIn}. <Link href="/pricing" className="underline decoration-2 underline-offset-6">See what you get</Link></p>
            )}
          </div>
          <Drawing solution={s} />
        </div>
      </section>

      <section className="wrap grid gap-x-[clamp(32px,5vw,80px)] gap-y-8 pt-[clamp(64px,8vw,120px)] lg:grid-cols-[minmax(0,.9fr)_minmax(0,1fr)]">
        <div>
          <h2 className="section-title">Who it’s for</h2>
          <p className="mt-6 max-w-[38ch] text-[clamp(20px,1.7vw,24px)] leading-normal text-muted">{s.audience}</p>
        </div>
        <div>
          <h3 className="text-[clamp(26px,2.4vw,35px)]">It helps when</h3>
          <ul className="mt-5 border-t border-line">
            {s.problems.map((p) => <li key={p} className="border-b border-line py-5 text-[clamp(20px,1.7vw,24px)] leading-snug font-semibold">{p}</li>)}
          </ul>
        </div>
      </section>

      <section className="mt-[clamp(72px,9vw,136px)] bg-surface py-[clamp(64px,8vw,120px)]">
        <div className="wrap">
          <h2 className="section-title">What you get</h2>
          <dl className="mt-[clamp(28px,4vw,56px)] grid gap-x-[clamp(32px,5vw,80px)] sm:grid-cols-2">
            {s.capabilities.map((c) => (
              <div key={c.title} className="border-t border-line py-7">
                <dt className="font-display text-[clamp(26px,2.4vw,34px)] leading-tight font-extrabold tracking-[-.02em]">{c.title}</dt>
                <dd className="mt-2 max-w-[42ch] text-[19px] leading-normal text-muted">{c.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-[60ch] text-[20px] leading-normal"><b>Good for </b>{s.useCases.map((u, i) => (i && !/^[A-Z]{2}/.test(u) ? u[0].toLowerCase() + u.slice(1) : u)).join(', ').replace(/^./, (c) => c.toLowerCase())}.</p>
        </div>
      </section>

      <section className="wrap pt-[clamp(72px,9vw,136px)]">
        <h2 className="section-title">{related.some(isConcept) ? 'Related work' : 'Where we’ve done it'}</h2>
        <div className={`mt-[clamp(32px,4.4vw,64px)] grid gap-x-[clamp(24px,2.6vw,40px)] gap-y-12 ${related.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {related.map((p, i) => {
            const full = related.length === 1 || (i === 0 && related.length === 3)
            return <ProjectCard key={p.slug} project={p} className={full ? 'md:col-span-full' : ''} shape={full ? 'aspect-[8/5] md:aspect-[16/7]' : 'aspect-[8/5]'} />
          })}
        </div>
      </section>

      <Steps key={s.slug} title="How it works" steps={s.steps} />
      {more[s.slug]}
      <Questions key={`q-${s.slug}`} questions={s.faqs} />

      <section className="wrap pt-[clamp(64px,8vw,120px)]">
        <h2 className="text-[clamp(30px,3.4vw,48px)]">Other things we build</h2>
        <ul className="mt-5 flex flex-wrap gap-x-9 gap-y-1 text-[clamp(20px,1.7vw,23px)] font-bold">
          {solutions.filter((o) => o !== s).map((o) => (
            <li key={o.slug}><Link href={`/solutions/${o.slug}`} className="inline-block py-2 underline decoration-line decoration-2 underline-offset-6 transition-colors hover:decoration-brand">{o.name}</Link></li>
          ))}
        </ul>
      </section>
      <Quote topic={s.topic} title={heading} />
    </>
  )
}
