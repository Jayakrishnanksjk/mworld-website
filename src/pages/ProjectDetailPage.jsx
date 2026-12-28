import Button from '../components/Button.jsx'
import Quote from '../components/Quote.jsx'
import { Icon } from '../components/Icons.jsx'
import { getProjectBySlug, projects } from '../data/projects.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

export default function ProjectDetailPage({ slug }) {
  const project = getProjectBySlug(slug) ?? projects[0]
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3)

  usePageMeta(`${project.name} — Case Study | 1000X`, project.text)

  return (
    <>
      <section className="py-12 lg:py-18" style={{ backgroundColor: project.colour, color: project.ink }}>
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-bold opacity-85">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/work" className="hover:underline">Work</Link>
            <span>/</span>
            <span>{project.name}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)]">
            <div>
              <span className="inline-block rounded-full border border-current/35 px-3.5 py-1 text-sm font-bold">
                {project.industry} · {project.made}
              </span>
              <h1 className="section-title mt-4">{project.name}</h1>
              <p className="mt-5 max-w-[44ch] text-xl leading-relaxed opacity-90">{project.text}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.link && (
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-current bg-current/12 px-6 text-lg font-bold transition hover:bg-current/22"
                  >
                    {project.link.label} ↗
                  </a>
                )}
                <Link
                  href={`/quote?topic=${encodeURIComponent(project.made)}`}
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-current/55 px-6 text-lg font-bold transition hover:border-current"
                >
                  Build something like this
                </Link>
              </div>
            </div>

            {project.web ? (
              <div className="overflow-hidden rounded-[22px] border border-white/25 shadow-[0_32px_70px_rgba(0,0,0,.35)]">
                <img src={project.web.src} alt={project.web.alt} className="block w-full" />
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {project.phones.map((ph) => (
                  <div key={ph.alt} className="overflow-hidden rounded-[22px] border border-white/25 shadow-[0_24px_50px_rgba(0,0,0,.35)]">
                    <img src={ph.src} alt={ph.alt} className="block w-full" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Case study details */}
      <section className="wrap pt-16 lg:pt-24">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[24px] border border-line bg-surface p-7">
            <p className="text-xs font-extrabold tracking-widest text-brand uppercase">The Challenge</p>
            <p className="mt-3 text-lg leading-relaxed text-muted">{project.challenge}</p>
          </div>
          <div className="rounded-[24px] border border-line bg-surface p-7">
            <p className="text-xs font-extrabold tracking-widest text-brand uppercase">What We Built</p>
            <p className="mt-3 text-lg leading-relaxed text-muted">{project.solution}</p>
          </div>
          <div className="rounded-[24px] border border-line bg-surface p-7">
            <p className="text-xs font-extrabold tracking-widest text-brand uppercase">Key Deliverables</p>
            <ul className="mt-3 grid gap-2.5">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 font-semibold">
                  <Icon name="check" className="size-4 shrink-0 text-brand" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile screens gallery */}
        {project.phones?.length > 0 && (
          <div className="mt-16">
            <h2 className="text-[clamp(28px,3vw,42px)]">Mobile screens &amp; responsive views</h2>
            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {project.phones.map((ph) => (
                <figure key={ph.alt} className="overflow-hidden rounded-[24px] border border-line bg-surface p-3">
                  <img src={ph.src} alt={ph.alt} loading="lazy" className="w-full rounded-[16px]" />
                  <figcaption className="mt-3 px-1 text-sm font-semibold text-muted">{ph.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* More work */}
        <div className="mt-18 border-t border-line pt-12">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[clamp(26px,3vw,38px)]">More client references</h2>
            <Link href="/work" className="font-bold text-brand hover:underline">All projects →</Link>
          </div>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug} className="rounded-[22px] border border-line bg-surface p-6 transition hover:border-brand">
                <p className="text-xs font-extrabold text-brand uppercase">{o.industry}</p>
                <h3 className="mt-2 text-2xl">{o.name}</h3>
                <p className="mt-2 text-sm text-muted">{o.text}</p>
                <Link href={`/work/${o.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand">
                  View case study
                  <Icon name="arrowRight" className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Quote />
    </>
  )
}
