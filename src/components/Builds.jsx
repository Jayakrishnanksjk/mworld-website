import { useRef } from 'react'
import Drawing, { groundOf } from './Drawing.jsx'
import { projects } from '../data/projects.js'
import { solutions } from '../data/solutions.js'
import { gsap, MOTION, useGSAP } from '../hooks/motion.js'
import { Link } from '../hooks/useRouter.jsx'

const [websites, ...rest] = solutions.slice(0, 3)
const sites = projects.filter((p) => p.web).map((p) => p.web.src)
const columns = [sites.filter((_, i) => i % 2), sites.filter((_, i) => i % 2 === 0)]

/** Real website designs on a tilted wall. The two columns slide past each other as the page scrolls. */
function Wall() {
  return (
    <div aria-hidden="true" className="absolute inset-x-[-6%] top-[-18%] bottom-[-18%] flex rotate-[-9deg] justify-end gap-4 lg:left-[45%] lg:gap-5">
      {columns.map((column, c) => (
        <div key={c} data-column className={`flex w-1/2 flex-col gap-4 will-change-transform lg:gap-5 ${c ? '-mt-[6%]' : '-mt-[26%]'}`}>
          {column.map((src) => (
            <img key={src} src={src} alt="" width="1280" height="800" loading="lazy" className="h-auto w-full rounded-xl shadow-[0_18px_40px_rgba(0,0,0,.35)]" />
          ))}
        </div>
      ))}
    </div>
  )
}

function Words({ s, as: Name }) {
  return (
    <>
      <Name className="text-[clamp(44px,5.6vw,80px)]">{s.name}</Name>
      <p className="mt-5 max-w-[36ch] text-[clamp(19px,1.6vw,22px)] leading-normal">{s.summary}</p>
      <Link href={`/solutions/${s.slug}`} className="mt-5 inline-flex min-h-11 items-center text-xl font-bold underline decoration-2 underline-offset-6 outline-current">More about {s.shortName.toLowerCase()}</Link>
    </>
  )
}

/** Websites, online stores and apps, each on a panel of its own colour. */
export default function Builds({ title }) {
  const root = useRef(null)
  const Name = title ? 'h3' : 'h2'

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const scrollTrigger = { trigger: '[data-wall]', start: 'top bottom', end: 'bottom top', scrub: true }
        gsap.utils.toArray('[data-column]', root.current).forEach((column, i) => {
          gsap.fromTo(column, { yPercent: i ? -9 : 3 }, { yPercent: i ? 5 : -11, ease: 'none', scrollTrigger })
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={`wrap ${title ? 'pt-[clamp(64px,8vw,120px)]' : ''}`}>
      {title && <h2 className="section-title mb-[clamp(28px,4vw,56px)]">{title}</h2>}
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <article data-wall className="relative flex flex-col overflow-clip rounded-[28px] bg-[#0c2a63] text-white lg:col-span-2 lg:min-h-[580px] lg:justify-end">
          <div className="relative z-1 p-7 lg:w-[44%] lg:p-12"><Words s={websites} as={Name} /></div>
          <div className="relative h-[340px] overflow-clip sm:h-[460px] lg:absolute lg:inset-0 lg:h-auto">
            <Wall />
            <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#0c2a63_42%,rgba(12,42,99,0)_54%)] lg:block" />
          </div>
        </article>
        {rest.map((s, i) => {
          const { ground, ink } = groundOf(s)
          return (
            <article key={s.slug} style={{ backgroundColor: ground, color: ink }} className="flex flex-col overflow-clip rounded-[28px]">
              <div className="p-7 lg:p-12 lg:pb-0"><Words s={s} as={Name} /></div>
              <div className={`relative mt-auto px-7 pt-4 lg:h-[510px] lg:px-12 lg:pt-12 ${i ? 'h-[min(80vw,480px)]' : 'pb-9 lg:pb-0'}`}>
                <Drawing solution={s} />
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
