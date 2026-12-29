import { isConcept } from '../data/projects.js'
import { Link } from '../hooks/useRouter.jsx'

/** A project's screens on a panel of its own colour, running off the bottom edge. */
function ProjectPicture({ project: p, loading }) {
  if (p.web) {
    return (
      <img {...p.web} alt="" sizes="(min-width: 1024px) 600px, 92vw" width="1280" height="800" loading={loading} className="absolute top-[12%] left-[7%] h-auto w-[86%] rounded-t-md transition-transform duration-500 ease-soft group-hover:-translate-y-2" />
    )
  }
  const [left, right] = p.sides
  return [
    [left, 'left-[7%] top-[24%]'],
    [right, 'right-[7%] top-[24%]'],
    [p.phones[1] ?? p.phones[0], 'left-[36%] top-[10%]'],
  ].map(([s, place]) => (
    <img key={s.src} {...s} alt="" sizes="(min-width: 1024px) 350px, 30vw" width="540" height="1133" loading={loading} className={`absolute h-auto w-[28%] rounded-[clamp(12px,1.7vw,24px)] border-[clamp(3px,.4vw,6px)] border-[#081a3a] transition-transform duration-500 ease-soft group-hover:-translate-y-2 ${place}`} />
  ))
}

/** The picture, the name and what the project had to solve. The whole card opens the case study. */
export default function ProjectCard({ project: p, as: Name = 'h3', className = '', shape = 'aspect-[8/5]', text = p.challenge, first = false }) {
  return (
    <article className={`group relative ${className}`}>
      <div style={{ backgroundColor: p.colour }} className={`relative overflow-clip rounded-lg ${shape}`}>
        <ProjectPicture project={p} loading={first ? 'eager' : 'lazy'} />
      </div>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Name className="text-[clamp(30px,2.8vw,42px)] leading-none">
          <Link href={`/work/${p.slug}`} className="decoration-3 underline-offset-6 after:absolute after:inset-0 after:rounded-lg group-hover:underline">{p.name}</Link>
        </Name>
        <p className={`text-[17px] font-semibold ${isConcept(p) ? 'text-muted' : 'text-link-colour'}`}>{p.status}</p>
      </div>
      <p className="mt-1 text-[17px] text-muted">{p.industry}</p>
      {text && <p className="mt-3 max-w-[54ch] text-[19px] leading-normal">{text}</p>}
    </article>
  )
}
