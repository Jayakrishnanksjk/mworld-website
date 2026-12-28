import Logo from './Logo.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { solutions } from '../data/solutions.js'
import { site, telLink, whatsappLink } from '../data/site.js'
import { Link } from '../hooks/useRouter.jsx'

const newTab = { target: '_blank', rel: 'noopener' }
const item = 'inline-block py-1.5 text-foot-muted transition-colors hover:text-white'

const company = [
  { label: 'Work', href: '/work' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Get a quote', href: '/quote' },
]
// Sister products from DMS.
const family = [
  { label: 'dms.family', href: 'https://dms.family/' },
  { label: 'Labm', href: 'https://labm.in/' },
  { label: 'mStream CMS', href: 'https://mstream.in/' },
  { label: 'PrimeAds', href: 'https://primeads.ai/' },
]
const policies = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Cancellations and refunds', href: '/refund' },
]

function Column({ title, children, className }) {
  return (
    <div className={className}>
      <h2 className="text-xl tracking-normal">{title}</h2>
      <ul className="mt-3">{children}</ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="mt-[clamp(56px,8vw,120px)] border-t border-line bg-foot text-[17px] text-white">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 pt-14 pb-10 lg:grid-cols-[1.9fr_1.15fr_.8fr_1.5fr] lg:gap-x-10">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" aria-label="1000X home" className="inline-block"><Logo className="h-9 w-auto" /></Link>
          <p className="mt-5 max-w-[30ch] text-foot-muted">Websites and mobile apps, designed and built with you in Kerala.</p>
          <a href={whatsappLink()} {...newTab} className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-black/25 py-2.5 pr-5 pl-4 transition-colors hover:border-white/50">
            <WhatsAppIcon className="size-7 text-[#25d366]" />
            <span className="leading-tight">
              <span className="block text-sm text-foot-muted">Chat with us on</span>
              <b className="block text-lg">WhatsApp</b>
            </span>
          </a>
        </div>
        <Column title="What we build">
          {solutions.map((s) => (
            <li key={s.slug}><Link href={`/solutions/${s.slug}`} className={item}>{s.shortName}</Link></li>
          ))}
        </Column>
        <div className="grid content-start gap-y-8">
          <Column title="Company">
            {company.map((l) => (
              <li key={l.href}><Link href={l.href} className={item}>{l.label}</Link></li>
            ))}
          </Column>
          <Column title="Also from DMS">
            {family.map((l) => (
              <li key={l.href}><a href={l.href} {...newTab} className={item}>{l.label}</a></li>
            ))}
          </Column>
        </div>
        <Column title="Contact" className="col-span-2 lg:col-span-1">
          <li><a href={telLink} className={item}>{site.phone}</a></li>
          <li><a href={`mailto:${site.email}`} className={item}>{site.email}</a></li>
          <li className="py-1.5 text-foot-muted">{site.hours}</li>
          <li className="py-1.5 text-foot-muted">{site.address}</li>
        </Column>
      </div>
      {/* Room is left at the end of this row for the WhatsApp button. */}
      <div className="wrap border-t border-white/15 pt-5 pr-16 pb-9 text-base text-foot-muted sm:pr-44">
        <p className="flex flex-wrap gap-x-7 gap-y-1">
          <a href={site.parent.href} {...newTab} className="font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">{site.parent.text}</a>
          {policies.map((l) => <Link key={l.href} href={l.href} className="transition-colors hover:text-white">{l.label}</Link>)}
        </p>
        <p className="mt-2 flex flex-wrap gap-x-7 gap-y-1"><span>© {new Date().getFullYear()} {site.company}</span><span>GSTIN {site.gstin}</span></p>
      </div>
    </footer>
  )
}
