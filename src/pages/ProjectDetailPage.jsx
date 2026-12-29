import NotFoundPage from './NotFoundPage.jsx'
import Button from '../components/Button.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Quote from '../components/Quote.jsx'
import { getProjectBySlug, isConcept, projects } from '../data/projects.js'
import { solutions } from '../data/solutions.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

const phone = 'h-auto w-full rounded-[clamp(18px,2.2vw,32px)] border-[clamp(4px,.5vw,7px)] border-[#081a3a]'

export default function ProjectDetailPage({ slug }) {
  const project = getProjectBySlug(slug)
  return project ? <Project p={project} /> : <NotFoundPage />
}

/** Two more of the same kind: live work leads to live work, concepts to concepts. */
const others = (p) => {
  const same = projects.filter((o) => isConcept(o) === isConcept(p))
  const at = same.indexOf(p)
  return [same[(at + 1) % same.length], same[(at + 2) % same.length]]
}

const serviceFor = (p) => (p.made.toLowerCase().includes('app') ? 'app-development' : isConcept(p) ? 'ui-ux-design' : 'website-development')

function Part({ title, children }) {
  return (
    <div className="grid gap-x-[clamp(32px,5vw,80px)] gap-y-4 border-t border-line py-[clamp(32px,4vw,60px)] lg:grid-cols-[minmax(0,.55fr)_minmax(0,1fr)]">
      <h2 className="text-[clamp(32px,3.2vw,48px)]">{title}</h2>
      <div className="max-w-[56ch] text-[clamp(20px,1.6vw,23px)] leading-normal">{children}</div>
    </div>
  )
}

function Project({ p }) {
  const concept = isConcept(p)
  const screens = (p.web ? p.phones : p.phones.slice(-2)).slice(0, 3)
  const service = solutions.find((s) => s.slug === serviceFor(p))
  usePageMeta(`${p.name}: ${p.industry.toLowerCase()} | 1000X`, p.text)

  return (
    <article>
      <header style={{ backgroundColor: p.colour, color: p.ink }} className="flow-root overflow-clip pt-6">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="text-[17px]">
            <Link href="/work" className="inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-5 outline-current">All work</Link>
          </nav>
          <h1 className="mt-[clamp(12px,2vw,28px)] text-[clamp(54px,8.4vw,128px)] leading-[.92]">{p.name}</h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <p className="max-w-[44ch] text-[clamp(20px,1.8vw,25px)] leading-snug">{p.text}</p>
            {p.link && (
              <Button href={p.link.href} target="_blank" rel="noopener" className="min-h-14 px-7">{p.link.label}</Button>
            )}
          </div>
          {p.web ? (
            <img {...p.web} sizes="(min-width: 1240px) 1240px, 95vw" width="1280" height="800" fetchPriority="high" className="mt-[clamp(32px,4vw,60px)] block h-auto w-full rounded-t-lg" />
          ) : (
            <div className="mt-[clamp(32px,4vw,60px)] -mb-16 grid grid-cols-3 items-start gap-[4%] sm:px-[12%]">
              {[p.sides[0], p.phones[1] ?? p.phones[0], p.sides[1]].map((s, i) => <img key={s.src} {...s} sizes="(min-width: 1024px) 350px, 30vw" width="540" height="1133" className={`${phone} ${i === 1 ? '' : 'mt-[18%]'}`} />)}
            </div>
          )}
        </div>
      </header>

      <div className="wrap pt-[clamp(40px,5vw,72px)]">
        <dl className="grid gap-x-[clamp(24px,4vw,64px)] gap-y-6 pb-[clamp(40px,5vw,72px)] sm:grid-cols-3">
          {[['Industry', p.industry], ['What we did', p.did.join(', ')], ['Status', p.status]].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[17px] text-muted">{k}</dt>
              <dd className="mt-0.5 text-[21px] leading-snug font-bold">{v}</dd>
            </div>
          ))}
        </dl>
        <Part title="The challenge"><p>{p.challenge}</p></Part>
        <Part title="How we approached it"><p>{p.approach}</p></Part>
      </div>

      <section style={{ backgroundColor: p.colour, color: p.ink }} className="py-[clamp(56px,7vw,112px)]">
        <div className="wrap grid items-center gap-x-[clamp(32px,5vw,80px)] gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div>
            <h2 className="text-[clamp(38px,4.4vw,66px)]">Decisions that shaped it</h2>
            <dl className="mt-[clamp(24px,3vw,44px)]">
              {p.decisions.map((d) => (
                <div key={d.title} className="border-t border-current/30 py-5">
                  <dt className="text-[23px] leading-tight font-bold">{d.title}</dt>
                  <dd className="mt-1.5 max-w-[46ch] text-[19px] leading-normal">{d.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="flex items-start justify-center gap-[clamp(10px,2vw,28px)]">
            {screens.map((s, i) => <li key={s.src} className={`min-w-0 max-w-[290px] flex-1 ${screens.length > 1 && i % 2 === 0 ? 'mt-[9%]' : ''}`}><img {...s} sizes="290px" width="540" height="1133" loading="lazy" className={phone} /></li>)}
          </ul>
        </div>
      </section>

      <div className="wrap pt-[clamp(56px,7vw,104px)]">
        <Part title={concept ? 'What we designed' : 'What we built'}>
          <p>{p.solution}</p>
          <ul className="mt-6 grid gap-x-8 text-[19px] sm:grid-cols-2">
            {p.features.map((f) => <li key={f} className="border-t border-line py-3 leading-snug">{f}</li>)}
          </ul>
        </Part>
        <Part title={concept ? 'Try it' : 'Where it is now'}>
          <p>{p.now}{concept && p.link && <> <a href={p.link.href} target="_blank" rel="noopener" className="font-bold underline decoration-brand decoration-2 underline-offset-6">Open it</a></>}</p>
          {concept && <p className="mt-4 text-[19px] text-muted">This is a design concept by 1000X. It isn’t the official website of {p.name}.</p>}
          <p className="mt-4"><Link href={`/solutions/${service.slug}`} className="text-link">How we do {service.name === 'UI/UX design' ? service.name : service.name.toLowerCase()}</Link></p>
        </Part>
      </div>

      <section className="wrap pt-[clamp(40px,5vw,80px)]">
        <h2 className="text-[clamp(38px,4.4vw,66px)]">More like this</h2>
        <div className="mt-[clamp(28px,3.4vw,48px)] grid gap-x-[clamp(24px,2.6vw,40px)] gap-y-12 md:grid-cols-2">
          {others(p).map((o) => <ProjectCard key={o.slug} project={o} text={null} />)}
        </div>
      </section>
      <Quote topic={service.topic} title="Have a similar challenge?" text="Let’s discuss your project. Send us a few lines and we’ll reply with our questions, then a plan and a price." />
    </article>
  )
}
