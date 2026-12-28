import { projects } from '../data/projects.js'
import { Link } from '../hooks/useRouter.jsx'

function Cards({ copy }) {
  return (
    <ul aria-hidden={copy} inert={copy} className={`flex shrink-0 ${copy ? 'motion-reduce:hidden' : ''}`}>
      {projects.map((p) => {
        const { src } = p.web ?? p.phones[1]
        return (
          <li key={p.slug} className="mr-3 shrink-0 sm:mr-4">
            <Link href={`/work/${p.slug}`} className="flex items-center gap-3.5 rounded-2xl bg-white p-2.5 pr-6 text-[#081a3a] outline-white transition-colors hover:bg-[#dbe9fd]">
              <img src={src} alt="" className="h-14 w-20 rounded-lg object-cover object-top" />
              <span className="leading-tight whitespace-nowrap">
                <b className="block text-[19px]">{p.name}</b>
                <span className="text-base text-[#4a5d7e]">{p.made.includes('concept') ? 'Design concept' : p.made}</span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/** Every project in a slow, endless row. It waits while someone points at it, touches it or tabs into it. */
export default function ClientStrip() {
  return (
    <nav aria-label="Projects" className="overflow-clip pt-2 pb-8 motion-reduce:overflow-x-auto lg:pb-10">
      <div className="strip flex w-max pl-3 sm:pl-4">
        <Cards copy={false} />
        <Cards copy />
      </div>
    </nav>
  )
}
