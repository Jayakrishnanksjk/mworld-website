import Logo from './Logo.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { solutions } from '../data/solutions.js'
import { site, telLink, whatsappLink } from '../data/site.js'
import { Link } from '../hooks/useRouter.jsx'

const newTab = { target: '_blank', rel: 'noopener' }
const linkClass = 'inline-block py-1 text-[15px] text-foot-muted transition-colors hover:text-white'

const companyLinks = [
  { label: 'Work & References', href: '/work' },
  { label: 'Blog & Playbooks', href: '/blog' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Get a quote', href: '/quote' },
]

const policyLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Cancellation & Refund', href: '/refund' },
]

function Column({ title, children }) {
  return (
    <div>
      <h2 className="font-display text-base font-extrabold tracking-wider text-white uppercase">{title}</h2>
      <ul className="mt-3.5 space-y-1">{children}</ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="mt-[clamp(64px,8vw,120px)] border-t border-white/12 bg-foot text-[15px] text-white">
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 py-14 lg:grid-cols-[1.65fr_1.05fr_1fr_1.3fr] lg:gap-x-10">
        {/* Brand & Registered Office */}
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="inline-block">
            <Logo className="h-8 w-auto" />
          </Link>
          <p className="mt-4 max-w-[34ch] leading-relaxed text-foot-muted">
            Websites, mobile apps, e-commerce, Group Shopping, Multi-Shop, Delivery Partner apps &amp; billing integrations — engineered in Kerala.
          </p>
          <address className="mt-5 not-italic text-sm leading-relaxed text-foot-muted">
            <strong className="block font-bold text-white">{site.company}</strong>
            <span className="mt-1 block max-w-[34ch]">{site.address}</span>
            <span className="mt-1.5 block text-xs text-foot-muted/85">GSTIN: {site.gstin}</span>
          </address>
        </div>

        {/* Solutions */}
        <Column title="Solutions">
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}`} className={linkClass}>{s.shortName}</Link>
            </li>
          ))}
        </Column>

        {/* Company & Legal */}
        <div>
          <Column title="Company">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>{l.label}</Link>
              </li>
            ))}
          </Column>
          <div className="mt-6 border-t border-white/10 pt-5">
            <h2 className="font-display text-sm font-extrabold tracking-wider text-white/80 uppercase">Policies</h2>
            <ul className="mt-2.5 space-y-1">
              {policyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Customer Care & Contact */}
        <div className="col-span-2 lg:col-span-1">
          <Column title="Customer Care">
            <li>
              <a href={whatsappLink()} {...newTab} className="inline-flex items-center gap-2.5 py-1 text-foot-muted transition-colors hover:text-white">
                <WhatsAppIcon className="size-4 shrink-0 text-[#25d366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </li>
            <li>
              <a href={telLink} className="inline-flex items-center gap-2.5 py-1 text-foot-muted transition-colors hover:text-white">
                <Icon name="phone" className="size-4 shrink-0 text-brand" />
                <span>{site.phone}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 py-1 text-foot-muted transition-colors hover:text-white">
                <Icon name="mail" className="size-4 shrink-0 text-brand" />
                <span>{site.email}</span>
              </a>
            </li>
            <li className="flex items-center gap-2.5 pt-2 text-sm text-foot-muted">
              <Icon name="clock" className="size-4 shrink-0 text-foot-muted" />
              <span>{site.hours}</span>
            </li>
          </Column>

          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="text-xs font-extrabold tracking-wider text-white/75 uppercase">DMS Ecosystem</p>
            <ul className="mt-2.5 space-y-1 text-sm">
              <li>
                <a href="https://dms.family/" {...newTab} className="font-semibold text-foot-muted transition-colors hover:text-white">
                  dms.family ↗
                </a>
              </li>
              <li>
                <a href="https://labm.in/" {...newTab} className="font-semibold text-foot-muted transition-colors hover:text-white">
                  Labm (labm.in) ↗
                </a>
              </li>
              <li>
                <a href="https://mstream.in/" {...newTab} className="font-semibold text-foot-muted transition-colors hover:text-white">
                  CMS Platform (mstream.in) ↗
                </a>
              </li>
              <li>
                <a href="https://primeads.ai/" {...newTab} className="font-semibold text-foot-muted transition-colors hover:text-white">
                  PrimeAds (primeads.ai) ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom legal & brand row (room left on right for floating WhatsApp button) */}
      <div className="border-t border-white/12">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 py-5 pr-16 text-[14px] text-foot-muted sm:pr-44">
          <span>© {new Date().getFullYear()} {site.company}</span>
          <span>
            <strong className="font-bold text-white">1000X</strong> ·{' '}
            <a
              href={site.parent.href}
              {...newTab}
              className="font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              A DMS Product Solution
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
