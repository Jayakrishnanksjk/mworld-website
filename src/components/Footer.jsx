import Logo from './Logo.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { solutions } from '../data/solutions.js'
import { site, telLink, whatsappLink } from '../data/site.js'
import { Link } from '../hooks/useRouter.jsx'

const newTab = { target: '_blank', rel: 'noopener' }
const item = 'inline-block py-1 text-[15px] text-foot-muted transition-colors hover:text-white'

const company = [
  { label: 'Work', href: '/work' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Start a project', href: '/quote' },
]

const ecosystem = [
  { label: 'dms.family', href: 'https://dms.family/' },
  { label: 'Labm', href: 'https://labm.in/' },
  { label: 'mStream CMS', href: 'https://mstream.in/' },
  { label: 'PrimeAds', href: 'https://primeads.ai/' },
]

const policies = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Refunds', href: '/refund' },
]

function Column({ title, children, className = '' }) {
  return (
    <div className={className}>
      <h2 className="font-display text-sm font-extrabold tracking-widest text-white/90 uppercase">{title}</h2>
      <ul className="mt-4 space-y-1">{children}</ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="mt-[clamp(64px,8vw,120px)] border-t border-white/12 bg-foot text-[15px] text-white">
      {/* Even, well-balanced 5-column directory */}
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 py-14 lg:grid-cols-[1.65fr_1.05fr_0.85fr_0.95fr_1.35fr] lg:gap-x-8">
        {/* 1. Brand */}
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" aria-label="1000X home" className="inline-block">
            <Logo className="h-8 w-auto" />
          </Link>
          <p className="mt-4 max-w-[28ch] leading-relaxed text-foot-muted">
            Websites, online stores, mobile apps and software, planned, designed and built in Kerala.
          </p>
          <a
            href={whatsappLink()}
            {...newTab}
            className="mt-6 inline-flex items-center gap-3 rounded-md border border-white/18 bg-white/[0.04] py-2.5 pr-4.5 pl-3.5 transition-colors hover:border-white/45 hover:bg-white/[0.08]"
          >
            <WhatsAppIcon className="size-6 text-[#25d366]" />
            <span className="leading-tight">
              <span className="block text-xs text-foot-muted">Chat on</span>
              <b className="block text-base text-white">WhatsApp</b>
            </span>
          </a>
        </div>

        {/* 2. Solutions */}
        <Column title="Services">
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}`} className={item}>{s.shortName}</Link>
            </li>
          ))}
        </Column>

        {/* 3. Company */}
        <Column title="Company">
          {company.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={item}>{l.label}</Link>
            </li>
          ))}
        </Column>

        {/* 4. DMS Ecosystem */}
        <Column title="DMS Ecosystem">
          {ecosystem.map((l) => (
            <li key={l.href}>
              <a href={l.href} {...newTab} className={item}>{l.label}</a>
            </li>
          ))}
        </Column>

        {/* 5. Contact */}
        <Column title="Contact" className="col-span-2 lg:col-span-1">
          <li>
            <a href={telLink} className="inline-flex items-center gap-2 py-1 text-foot-muted transition-colors hover:text-white">
              <Icon name="phone" className="size-4 shrink-0 text-brand" />
              <span>{site.phone}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 py-1 text-foot-muted transition-colors hover:text-white">
              <Icon name="mail" className="size-4 shrink-0 text-brand" />
              <span>{site.email}</span>
            </a>
          </li>
          <li className="flex items-center gap-2 py-1 text-sm text-foot-muted">
            <Icon name="clock" className="size-4 shrink-0 text-foot-muted/80" />
            <span>{site.hours}</span>
          </li>
          <li className="pt-2 text-sm leading-relaxed text-foot-muted">{site.address}</li>
          <li className="pt-1 text-xs font-semibold text-foot-muted/75">GSTIN: {site.gstin}</li>
        </Column>
      </div>

      {/* Single clean bottom legal & brand bar (room left for floating WhatsApp button) */}
      <div className="border-t border-white/12">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 pr-16 text-sm text-foot-muted sm:pr-44">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} {site.company}</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>
              <strong className="font-bold text-white">1000X</strong>,{' '}
              <a
                href={site.parent.href}
                {...newTab}
                className="font-bold text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
              >
                A DMS Product Solution
              </a>
            </span>
          </div>

          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {policies.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
