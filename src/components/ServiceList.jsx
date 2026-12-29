import { useState } from 'react'
import Drawing, { groundOf } from './Drawing.jsx'
import { services } from '../data/home.js'
import { getProjectBySlug } from '../data/projects.js'
import { getSolutionBySlug } from '../data/solutions.js'
import { Link } from '../hooks/useRouter.jsx'

const list = services.map(getSolutionBySlug)

/** A website fills the panel and runs off its edge. Apps and drawings stand in the middle. */
function Preview({ solution }) {
  const web = solution.project && getProjectBySlug(solution.project).web
  return web ? (
    <img {...web} alt="" sizes="760px" width="1280" height="800" loading="lazy" className="appear absolute top-[13%] left-[9%] h-[87%] w-[91%] rounded-tl-lg object-cover object-left-top" />
  ) : (
    <Drawing solution={solution} className="appear" />
  )
}

/** The five main services as a list of names. On a computer, pointing at one shows a project of that kind. */
export default function ServiceList({ title }) {
  const [shown, setShown] = useState(0)

  return (
    <section className={`bg-foot text-white ${title ? 'mt-[clamp(72px,9vw,136px)] py-[clamp(64px,8vw,120px)]' : 'py-[clamp(40px,5vw,80px)]'}`}>
      <div className="wrap">
        {title && <h2 className="section-title max-w-[14ch]">{title}</h2>}
        <div className={`grid gap-x-[clamp(32px,5vw,80px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,.86fr)] ${title ? 'mt-[clamp(28px,4vw,56px)]' : ''}`}>
          <ul className="border-t border-white/20">
            {list.map((s, i) => (
              <li key={s.slug} className="border-b border-white/20">
                <Link
                  href={`/solutions/${s.slug}`}
                  onPointerEnter={() => setShown(i)}
                  onFocus={() => setShown(i)}
                  className={`group block py-[clamp(20px,2vw,28px)] outline-white transition-opacity duration-300 ${shown === i ? '' : 'lg:opacity-72 lg:hover:opacity-100'}`}
                >
                  <h3 className="text-[clamp(34px,4vw,58px)] leading-none">{s.name}</h3>
                  <span className="mt-2.5 block max-w-[46ch] text-[19px] leading-snug text-foot-muted">{s.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div aria-hidden="true" style={{ backgroundColor: groundOf(list[shown]).ground }} className="relative grid items-center overflow-clip rounded-lg p-[clamp(24px,3vw,48px)] transition-colors duration-500 max-lg:hidden">
            <Preview key={shown} solution={list[shown]} />
          </div>
        </div>
      </div>
    </section>
  )
}
