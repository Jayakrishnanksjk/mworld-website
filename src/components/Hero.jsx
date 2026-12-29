import Button from './Button.jsx'
import { hero } from '../data/home.js'
import { getProjectBySlug } from '../data/projects.js'
import { Link } from '../hooks/useRouter.jsx'

const words = hero.title.split(' ')
const LIGHT = 160
const HEAVY = 960
const weight = (i) => Math.round(LIGHT + ((HEAVY - LIGHT) * i) / (words.length - 1))

/** The headline goes from thin to heavy, the way the logo does. Each word keeps room for its final weight, so nothing moves while it grows. */
function Headline() {
  return (
    <h1 className="max-w-[17ch] text-[clamp(50px,13.6vw,72px)] leading-[.95] tracking-[-.025em] text-balance sm:text-[clamp(72px,9vw,132px)]">
      {words.map((w, i) => (
        <span key={i}>
          <span data-word={w} style={{ '--w': weight(i) }} className="grow-word">{w}</span>{' '}
        </span>
      ))}
    </h1>
  )
}

const phone = 'h-auto rounded-t-[clamp(16px,1.9vw,28px)] border-x-[clamp(4px,.45vw,7px)] border-t-[clamp(4px,.45vw,7px)] border-[#081a3a]'
const browser = 'absolute h-auto max-w-none rounded-tl-lg'

/** Real screens from live projects. Each panel opens its case study. */
function Panel({ slug, className, children }) {
  const p = getProjectBySlug(slug)
  return (
    <Link
      href={`/work/${slug}`}
      aria-label={`${p.name}: see the project`}
      style={{ backgroundColor: p.colour }}
      className={`relative block overflow-clip rounded-lg outline-offset-3 ${className}`}
    >
      {children(p)}
    </Link>
  )
}

export default function Hero() {
  return (
    <section id="home" className="overflow-clip">
      <div className="wrap pt-[clamp(36px,4.4vw,68px)]">
        <Headline />
        <div className="mt-[clamp(24px,2.8vw,40px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
          <p className="max-w-[52ch] text-[clamp(19px,1.55vw,22px)] leading-normal text-muted">{hero.text}</p>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <Button href="/quote" variant="primary" className="min-h-14 flex-1 px-7 whitespace-nowrap max-sm:px-3 sm:flex-none">Start a project</Button>
            <Button href="/work" className="min-h-14 flex-1 px-7 whitespace-nowrap max-sm:px-3 sm:flex-none">See our work</Button>
          </div>
        </div>
        <div className="mt-[clamp(32px,4vw,60px)] grid h-[clamp(230px,70vw,460px)] grid-cols-2 gap-3 sm:h-[clamp(300px,33vw,460px)] sm:grid-cols-[1.55fr_.95fr_1.5fr] sm:gap-4">
          <Panel slug="nool" className="max-sm:order-2">
            {(p) => (
              <>
                <img {...p.web} alt="" sizes="560px" width="1280" height="800" loading="lazy" className={`${browser} top-[14%] left-[8%] w-[125%] max-sm:hidden`} />
                <img {...p.phones[0]} alt="" sizes="(min-width: 640px) 280px, 38vw" width="540" height="1133" loading="lazy" className={`${phone} mx-auto mt-[16%] w-[76%] sm:hidden`} />
              </>
            )}
          </Panel>
          <Panel slug="grabzo">
            {(p) => <img {...p.phones[1]} alt="" sizes="(min-width: 640px) 280px, 38vw" width="540" height="1133" fetchPriority="high" className={`${phone} mx-auto mt-[16%] w-[76%] sm:mt-[13%]`} />}
          </Panel>
          <Panel slug="vendeats" className="max-sm:hidden">
            {(p) => <img {...p.web} alt="" sizes="540px" width="1280" height="800" loading="lazy" className={`${browser} top-[14%] left-[8%] w-[125%]`} />}
          </Panel>
        </div>
      </div>
    </section>
  )
}
