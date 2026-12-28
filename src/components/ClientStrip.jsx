import aryaasPark from '../assets/logos/aryaas-park.svg'
import aryaasRegent from '../assets/logos/aryaas-regent.png'
import grabzo from '../assets/logos/grabzo.svg'
import htl from '../assets/logos/htl.svg'
import nool from '../assets/logos/nool.svg'
import rsBrothers from '../assets/logos/rs-brothers.svg'
import supremePlaza from '../assets/logos/supreme-plaza.svg'
import transAsia from '../assets/logos/trans-asia.svg'
import vendEats from '../assets/logos/vendeats.svg'
import { projects } from '../data/projects.js'
import { Link } from '../hooks/useRouter.jsx'

// White logos, each with the height that makes them look the same size.
// A project without one shows its name instead.
const logos = {
  grabzo: [grabzo, 54],
  nool: [nool, 44],
  vendeats: [vendEats, 34],
  'htl-aircon': [htl, 38],
  'trans-asia-group': [transAsia, 50],
  'aryaas-regent': [aryaasRegent, 50],
  'rs-brothers': [rsBrothers, 40],
  'supreme-plaza': [supremePlaza, 60],
  'aryaas-park': [aryaasPark, 34],
}

function Logos({ copy }) {
  return (
    <ul aria-hidden={copy} inert={copy} className={`flex shrink-0 items-center ${copy ? 'motion-reduce:hidden' : ''}`}>
      {projects.map((p) => {
        const [src, height] = logos[p.slug] ?? []
        return (
          <li key={p.slug} className="mr-[clamp(40px,4.6vw,72px)] shrink-0">
            <Link
              href={`/work/${p.slug}`}
              aria-label={`${p.name}, ${p.made.toLowerCase()}`}
              className="flex h-18 items-center rounded-lg outline-offset-[-3px] outline-white transition-opacity hover:opacity-75"
            >
              {src ? (
                <img src={src} alt="" style={{ height }} className="w-auto max-w-none max-sm:scale-90" />
              ) : (
                <span className="font-display text-[30px] leading-none font-extrabold tracking-[-.02em] whitespace-nowrap">{p.name}</span>
              )}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/** The logos of everyone we've designed for, in a slow, endless row. It waits while someone points at it or tabs into it. */
export default function ClientStrip() {
  return (
    <nav aria-label="Projects" className="wrap pb-7 lg:pb-9">
      <div className="items-center gap-x-10 border-t border-white/25 pt-6 lg:flex lg:pt-7">
        <p className="shrink-0 text-[19px] leading-snug font-bold lg:max-w-[13ch]">Businesses we’ve designed for</p>
        <div className="mt-2 min-w-0 flex-1 overflow-clip [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] motion-reduce:overflow-x-auto lg:mt-0">
          <div className="strip flex w-max pl-6">
            <Logos copy={false} />
            <Logos copy />
          </div>
        </div>
      </div>
    </nav>
  )
}
