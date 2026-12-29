import Button from './Button.jsx'
import ProjectCard from './ProjectCard.jsx'
import { getProjectBySlug, projects, isConcept } from '../data/projects.js'
import { Link } from '../hooks/useRouter.jsx'

const [first, ...rest] = ['grabzo', 'nool', 'vendeats', 'htl-aircon'].map(getProjectBySlug)
const phone = 'block w-full rounded-[clamp(14px,1.9vw,28px)] border-[clamp(3px,.45vw,7px)] border-[#081a3a]'

/** Work that customers are using today, then the names of the design concepts. */
export default function Featured() {
  return (
    <section id="work" className="wrap pt-[clamp(72px,9vw,136px)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <h2 className="section-title max-w-[12ch]">Work that’s live today</h2>
        <Button href="/work" className="min-h-13 px-6 lg:mb-2">See all work</Button>
      </div>

      <article style={{ backgroundColor: first.colour, color: first.ink }} className="group relative mt-[clamp(32px,4.4vw,64px)] grid overflow-clip rounded-lg lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col p-[clamp(24px,3.4vw,56px)] lg:min-h-[560px]">
          <h3 className="text-[clamp(52px,6vw,92px)] leading-[.92]">
            <Link href={`/work/${first.slug}`} className="outline-current after:absolute after:inset-0">{first.name}</Link>
          </h3>
          <p className="mt-3 text-[18px] font-semibold">{first.industry}. {first.status}.</p>
          <p className="mt-6 max-w-[36ch] text-[clamp(20px,1.6vw,23px)] leading-snug lg:mt-auto">{first.challenge}</p>
          <span aria-hidden="true" className="mt-5 text-[19px] font-bold underline decoration-2 underline-offset-6">See how we solved it</span>
        </div>
        <div className="grid grid-cols-3 items-start gap-[clamp(10px,1.4vw,22px)] px-[clamp(20px,3vw,48px)] max-lg:h-[62vw] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[60%]">
          {[first.sides[0], first.phones[1], first.sides[1]].map((s, i) => (
            <img key={s.src} {...s} sizes="(min-width: 1024px) 240px, 30vw" width="540" height="1133" loading="lazy" className={`${phone} h-auto transition-transform duration-500 ease-soft group-hover:-translate-y-2 ${['mt-[34%]', 'mt-[12%]', 'mt-[56%]'][i]}`} />
          ))}
        </div>
      </article>

      <div className="mt-[clamp(48px,5vw,80px)] grid gap-x-[clamp(24px,2.6vw,40px)] gap-y-[clamp(48px,5vw,80px)] lg:grid-cols-12">
        <ProjectCard project={rest[0]} className="lg:col-span-7" shape="aspect-[8/5]" />
        <ProjectCard project={rest[1]} className="lg:col-span-5 lg:pt-[clamp(48px,7vw,112px)]" shape="aspect-[8/5] lg:aspect-[8/6.4]" />
        <ProjectCard project={rest[2]} className="lg:col-span-8 lg:col-start-3" />
      </div>

      <p className="mt-[clamp(56px,6vw,96px)] max-w-[62ch] border-t border-line pt-8 text-[clamp(21px,1.8vw,26px)] leading-relaxed">
        We’ve also made design concepts for{' '}
        {projects.filter(isConcept).map((p, i, all) => (
          <span key={p.slug}>
            {i > 0 && (i === all.length - 1 ? ' and ' : ', ')}
            <Link href={`/work/${p.slug}`} className="font-bold underline decoration-line decoration-2 underline-offset-5 transition-colors hover:decoration-brand">{p.name}</Link>
          </span>
        ))}
        . They show what we’d propose, and aren’t the official websites.
      </p>
    </section>
  )
}
