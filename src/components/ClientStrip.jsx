import Button from './Button.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { projects } from '../data/projects.js'
import { trustStats } from '../data/clients.js'
import { whatsappLink } from '../data/site.js'
import { Link } from '../hooks/useRouter.jsx'

const partners = [
  { name: 'TallyPrime', dot: '#f59e0b' },
  { name: 'Razorpay & UPI', dot: '#2f80ed' },
  { name: 'WhatsApp Business API', dot: '#25d366' },
  { name: 'Cashfree Split', dot: '#8b5cf6' },
  { name: 'Google Technical SEO', dot: '#10b981' },
  { name: 'Shiprocket & Delivery', dot: '#ec4899' },
  { name: 'Android & iOS', dot: '#06b6d4' },
]

function BrandCard({ project }) {
  const thumb = project.web?.src ?? project.phones[1]?.src ?? project.phones[0]?.src
  const isLive = Boolean(project.link?.href.startsWith('https://')) || project.slug === 'grabzo'

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group mr-4 flex w-[270px] shrink-0 items-center gap-3.5 rounded-[22px] border border-line bg-ink p-3 pr-4 transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_14px_34px_rgba(4,12,30,.22)] sm:w-[295px]"
    >
      <div
        className="relative size-15 shrink-0 overflow-hidden rounded-2xl border border-white/15"
        style={{ backgroundColor: project.colour }}
      >
        <img
          src={thumb}
          alt={project.name}
          loading="lazy"
          className="size-full object-cover object-top transition duration-500 group-hover:scale-110"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate font-display text-[21px] leading-tight font-extrabold text-text transition group-hover:text-brand">
            {project.name}
          </span>
          {isLive && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#10b981]/18 px-2 py-0.5 text-[10px] font-extrabold text-[#10b981] uppercase">
              <i className="size-1.5 rounded-full bg-[#10b981]" />
              Live
            </span>
          )}
        </div>
        <p className="mt-0.5 truncate text-xs font-bold text-muted">{project.industry}</p>
        <p className="mt-1 text-[11px] font-bold text-brand opacity-90 group-hover:underline">
          View reference →
        </p>
      </div>
    </Link>
  )
}

/** High-trust client showcase, live marquee, impact metrics, and partner ecosystem. */
export default function ClientStrip() {
  const doubled = [...projects, ...projects]

  return (
    <section className="relative overflow-clip border-b border-line bg-surface/75 py-14 lg:py-20">
      <div className="wrap">
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-brand uppercase">
              <span className="size-2 rounded-full bg-brand" />
              Trusted across Kerala &amp; South India
            </p>
            <h2 className="mt-2.5 text-[clamp(30px,3.6vw,48px)] leading-[1.02]">
              Trusted by businesses &amp; brands across Kerala &amp; India
            </h2>
            <p className="mt-2.5 max-w-[56ch] text-base text-muted sm:text-lg">
              From grocery apps and bus fleets to heritage jewellery houses, shipping lines, hotels, and supermarket chains — click any brand to inspect our work.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button href="/work" className="min-h-12 px-5 text-base">
              All {projects.length} case studies
              <Icon name="arrowRight" className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Infinite smooth visual brand marquee (pauses on hover) */}
      <div className="relative mt-9 overflow-hidden py-2">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-surface to-transparent sm:w-24" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-surface to-transparent sm:w-24" />
        <div className="marquee-track pl-4">
          {doubled.map((p, idx) => (
            <BrandCard key={`${p.slug}-${idx}`} project={p} />
          ))}
        </div>
      </div>

      <div className="wrap mt-10">
        {/* Elevated impact stats */}
        <dl className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-5">
          {trustStats.map((s) => (
            <div key={s.label} className="rounded-[22px] border border-line bg-ink/85 p-5 sm:p-6">
              <dt className="font-display text-[clamp(34px,3.6vw,48px)] leading-none font-extrabold text-brand">
                {s.value}
              </dt>
              <dd className="mt-2 text-sm leading-snug font-semibold text-muted sm:text-[15px]">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>

        {/* Partner ecosystem + conversion CTA bar */}
        <div className="mt-8 flex flex-col justify-between gap-6 rounded-[24px] border border-line bg-ink p-5 sm:p-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-muted uppercase">
              Built to plug into your existing stack
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {partners.map((p) => (
                <span
                  key={p.name}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-bold text-text"
                >
                  <i className="size-2 rounded-full" style={{ backgroundColor: p.dot }} />
                  {p.name}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <Button
              href={whatsappLink('Hi 1000X, I saw your client work and would like to discuss a project for my business.')}
              target="_blank"
              rel="noopener"
              variant="primary"
              className="min-h-12 px-5 text-base"
            >
              <WhatsAppIcon className="size-4" />
              Book a free 15-min call
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
