import PageTitle from '../components/PageTitle.jsx'
import Quote from '../components/Quote.jsx'
import { projects } from '../data/projects.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

const isConcept = (p) => p.made.includes('concept')
const built = projects.filter((p) => !isConcept(p))
const concepts = projects.filter(isConcept)

/** A finished project on its own colour, screens and all. */
function Built({ p, wide }) {
  return (
    <li className={wide ? 'lg:col-span-7' : 'lg:col-span-5'}>
      <Link href={`/work/${p.slug}`} style={{ backgroundColor: p.colour, color: p.ink }} className="group flex h-full min-h-[520px] flex-col overflow-clip rounded-[28px]">
        <div className="px-7 pt-7 lg:px-10 lg:pt-10">
          <h3 className="text-[clamp(38px,4vw,58px)]">{p.name}</h3>
          <p className="mt-3 max-w-[38ch] text-[19px] leading-normal">{p.text}</p>
        </div>
        <div className="relative mt-8 min-h-[270px] flex-1">
          {p.web ? (
            <img src={p.web.src} alt={p.web.alt} loading="lazy" className="absolute top-0 left-7 h-full w-full rounded-tl-2xl object-cover object-left-top shadow-[0_18px_44px_rgba(0,0,0,.35)] transition-transform duration-500 ease-soft group-hover:-translate-y-2 lg:left-10" />
          ) : (
            <div className="absolute inset-x-7 top-0 flex items-start justify-center gap-5 lg:inset-x-10">
              {p.phones.map((s, i) => (
                <img key={s.src} {...s} loading="lazy" className={`w-[30%] min-w-[130px] max-w-[190px] rounded-[22px] border-[5px] border-[#081a3a] shadow-[0_18px_44px_rgba(0,0,0,.35)] transition-transform duration-500 ease-soft group-hover:-translate-y-2 ${i === 1 ? '' : 'mt-10'} ${i === 2 ? 'max-sm:hidden' : ''}`} />
              ))}
            </div>
          )}
        </div>
      </Link>
    </li>
  )
}

export default function WorkPage() {
  usePageMeta('Our work | 1000X', 'Apps and websites we have built, and website designs for hotels, shops, jewellers and restaurants.')

  return (
    <>
      <PageTitle title="Our work">Apps and websites in use today, and designs we’ve made for businesses across South India.</PageTitle>
      <section className="wrap">
        <h2 className="sr-only">Built and in use</h2>
        <ul className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {built.map((p, i) => <Built key={p.slug} p={p} wide={i % 4 === 0 || i % 4 === 3} />)}
        </ul>
      </section>
      <section className="wrap pt-[clamp(64px,8vw,120px)]">
        <h2 className="text-[clamp(38px,4.8vw,68px)]">Design concepts</h2>
        <p className="mt-4 max-w-[52ch] text-xl leading-normal text-muted">Full home pages we designed to show what these businesses could have. They aren’t the businesses’ official websites.</p>
        <ul className="mt-[clamp(28px,3.6vw,48px)] grid gap-x-6 gap-y-11 sm:grid-cols-2 lg:gap-x-8">
          {concepts.map((p, i) => (
            // An odd one out would leave a gap at the end, so the first takes a full row.
            <li key={p.slug} className={i === 0 && concepts.length % 2 ? 'sm:col-span-2' : ''}>
              <Link href={`/work/${p.slug}`} className="group block">
                <img src={p.web.src} alt={p.web.alt} loading="lazy" width="1280" height="800" className="aspect-[16/10] w-full rounded-2xl border border-line object-cover object-top" />
                <h3 className="mt-5 text-[30px] decoration-brand decoration-3 underline-offset-6 group-hover:underline">{p.name}</h3>
                <p className="mt-2 max-w-[48ch] leading-normal text-muted">{p.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Quote />
    </>
  )
}
