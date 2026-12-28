import NotFoundPage from './NotFoundPage.jsx'
import Quote from '../components/Quote.jsx'
import { getProjectBySlug, projects } from '../data/projects.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

const phoneFrame = 'rounded-[clamp(20px,2.4vw,34px)] border-[clamp(4px,.5vw,7px)] border-[#081a3a]'

export default function ProjectDetailPage({ slug }) {
  const project = getProjectBySlug(slug)
  return project ? <Project p={project} /> : <NotFoundPage />
}

function Project({ p }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  const concept = p.made.includes('concept')
  const screens = [...p.phones, ...(p.sides ?? [])]
  usePageMeta(`${p.name} | 1000X`, p.text)

  return (
    <>
      <section style={{ backgroundColor: p.colour, color: p.ink }} className="flow-root overflow-clip pt-[clamp(40px,5vw,72px)]">
        <div className="wrap">
          <h1 className="text-[clamp(54px,8.4vw,128px)] leading-[.92]">{p.name}</h1>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <p className="max-w-[44ch] text-[clamp(20px,1.8vw,25px)] leading-snug font-medium">{p.text}</p>
            {p.link && (
              <a href={p.link.href} target="_blank" rel="noopener" className="inline-flex min-h-[56px] items-center rounded-full border-2 border-current px-7 text-[19px] font-bold outline-current transition-colors hover:bg-current/12">{p.link.label}</a>
            )}
          </div>
          {p.web ? (
            <img src={p.web.src} alt={p.web.alt} width="1280" height="800" className="mt-[clamp(32px,4vw,60px)] block w-full rounded-t-[clamp(12px,1.6vw,22px)] shadow-[0_0_70px_rgba(0,0,0,.32)]" />
          ) : (
            <div className="mt-[clamp(32px,4vw,60px)] -mb-16 grid grid-cols-3 items-start gap-[4%] sm:px-[12%]">
              {p.phones.map((s, i) => <img key={s.src} {...s} className={`${phoneFrame} w-full shadow-[0_0_50px_rgba(0,0,0,.32)] ${i === 1 ? '' : 'mt-[18%]'}`} />)}
            </div>
          )}
        </div>
      </section>

      <section className="wrap grid gap-x-[clamp(32px,5vw,80px)] gap-y-10 pt-[clamp(56px,7vw,104px)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="grid gap-9">
          <div>
            <h2 className="text-[clamp(30px,3.2vw,46px)]">What was needed</h2>
            <p className="mt-3 max-w-[50ch] text-[21px] leading-normal text-muted">{p.challenge}</p>
          </div>
          <div>
            <h2 className="text-[clamp(30px,3.2vw,46px)]">What we made</h2>
            <p className="mt-3 max-w-[50ch] text-[21px] leading-normal text-muted">{p.solution}</p>
          </div>
          {concept && <p className="max-w-[60ch] text-muted">This is a design concept by 1000X. It isn’t the official website of {p.name}.</p>}
        </div>
        <div>
          <h2 className="text-[26px]">In this project</h2>
          <ul className="mt-4 border-t border-line text-[19px]">
            {p.features.map((f) => <li key={f} className="border-b border-line py-3.5">{f}</li>)}
          </ul>
        </div>
      </section>

      {p.web && (
        <section className="wrap pt-[clamp(56px,7vw,104px)]">
          <h2 className="text-[clamp(30px,3.2vw,46px)]">On a phone</h2>
          <ul style={{ backgroundColor: p.colour }} className="mt-7 flex justify-center gap-[clamp(12px,4vw,56px)] rounded-[28px] px-[clamp(14px,5vw,72px)] py-[clamp(24px,5vw,72px)]">
            {screens.map((s) => <li key={s.src} className="min-w-0 max-w-[300px] flex-1"><img {...s} loading="lazy" className={`${phoneFrame} w-full shadow-[0_20px_44px_rgba(0,0,0,.3)]`} /></li>)}
          </ul>
        </section>
      )}

      <Link href={`/work/${next.slug}`} style={{ backgroundColor: next.colour, color: next.ink }} className="group mt-[clamp(64px,8vw,120px)] block outline-current">
        <span className="wrap block py-[clamp(36px,4.6vw,68px)]">
          <span className="block text-xl font-bold">Next project</span>
          <span className="mt-2 block font-display text-[clamp(44px,6.4vw,92px)] leading-none font-extrabold tracking-[-.02em] decoration-4 underline-offset-8 group-hover:underline">{next.name}</span>
        </span>
      </Link>
      <Quote />
    </>
  )
}
