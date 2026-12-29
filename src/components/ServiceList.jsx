import Drawing, { groundOf } from './Drawing.jsx'
import { Icon } from './Icons.jsx'
import { services } from '../data/home.js'
import { getProjectBySlug } from '../data/projects.js'
import { getSolutionBySlug } from '../data/solutions.js'
import { Link } from '../hooks/useRouter.jsx'

const list = services.map(getSolutionBySlug)

/** Clean visual preview inside each service card. */
function CardPreview({ solution }) {
  const web = solution.project && getProjectBySlug(solution.project).web
  return web ? (
    <img
      {...web}
      alt=""
      sizes="(min-width: 1024px) 560px, 92vw"
      width="1280"
      height="800"
      loading="lazy"
      className="absolute top-[10%] left-[6%] h-[90%] w-[94%] rounded-tl-md object-cover object-left-top shadow-[0_14px_34px_rgba(4,11,25,0.4)] transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
    />
  ) : (
    <div className="w-full max-w-[92%] transition-transform duration-500 ease-soft group-hover:scale-[1.03]">
      <Drawing solution={solution} />
    </div>
  )
}

/** Five clean visual service cards — all visible at a glance, one click to explore. */
export default function ServiceList({ title }) {
  return (
    <section className={`bg-foot text-white ${title ? 'mt-[clamp(72px,9vw,136px)] py-[clamp(64px,8vw,112px)]' : 'py-[clamp(40px,5vw,72px)]'}`}>
      <div className="wrap">
        {title && (
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <h2 className="section-title max-w-[16ch]">{title}</h2>
              <p className="mt-3 max-w-[46ch] text-[19px] leading-snug text-foot-muted">
                Five core services — click any to see how we build it.
              </p>
            </div>
            <Link
              href="/solutions"
              className="inline-flex min-h-11 items-center gap-2 text-[17px] font-bold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              All services
              <Icon name="arrowRight" className="size-4" />
            </Link>
          </div>
        )}

        <ul className={`grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5 ${title ? 'mt-[clamp(28px,4vw,48px)]' : ''}`}>
          {list.map((s, i) => (
            <li key={s.slug} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <Link
                href={`/solutions/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/12 bg-white/[0.04] transition-colors duration-200 hover:border-brand hover:bg-white/[0.07]"
              >
                <div
                  style={{ backgroundColor: groundOf(s).ground }}
                  className="relative grid aspect-[16/10] items-center justify-items-center overflow-clip p-4 sm:p-5"
                >
                  <CardPreview solution={s} />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-[clamp(24px,2vw,30px)] leading-tight font-extrabold tracking-[-.01em] text-white">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-[16px] leading-snug text-foot-muted">
                    {s.tagline}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[16px] font-bold text-brand">
                    Explore
                    <Icon name="arrowRight" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
