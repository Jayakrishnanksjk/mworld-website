import Logo from './Logo.jsx'
import { links } from './Header.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { projects } from '../data/projects.js'
import { site, telLink, whatsappLink } from '../data/site.js'
import { Link } from '../hooks/useRouter.jsx'

// Finished sites that visitors can open. Design concepts are left out.
const live = projects.filter((p) => p.link?.href.startsWith('https://'))
const newTab = { target: '_blank', rel: 'noopener' }
const item = 'inline-block py-1.5 text-foot-muted transition-colors hover:text-white'

function Column({ title, children }) {
  return (
    <div>
      <h2 className="text-xl tracking-normal">{title}</h2>
      <ul className="mt-3">{children}</ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="mt-[clamp(56px,8vw,120px)] border-t border-line bg-foot text-[17px] text-white">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 pt-14 pb-10 lg:grid-cols-[2fr_1fr_1fr_1.35fr] lg:gap-x-10">
        <div className="col-span-2 lg:col-span-1">
          <Logo className="h-9 w-auto" />
          <p className="mt-5 max-w-[32ch] text-foot-muted">Websites and mobile apps, designed and built with you in Kerala.</p>
          <a href={whatsappLink()} {...newTab} className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-black/25 py-2.5 pr-5 pl-4 transition-colors hover:border-white/50">
            <WhatsAppIcon className="size-7 text-[#25d366]" />
            <span className="leading-tight">
              <span className="block text-sm text-foot-muted">Chat with us on</span>
              <b className="block text-lg">WhatsApp</b>
            </span>
          </a>
        </div>
        <Column title="Explore">
          {[...links, { label: 'Get a quote', href: '/quote' }].map((l) => (
            <li key={l.href}><Link href={l.href} className={item}>{l.label}</Link></li>
          ))}
        </Column>
        <Column title="Live projects">
          {live.map((p) => (
            <li key={p.name}><a href={p.link.href} {...newTab} className={item}>{p.name}</a></li>
          ))}
        </Column>
        <div className="col-span-2 lg:col-span-1">
          <Column title="Contact">
            <li><a href={whatsappLink()} {...newTab} className={item}>WhatsApp {site.whatsappShown}</a></li>
            <li><a href={telLink} className={item}>Call {site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className={item}>{site.email}</a></li>
            <li className="py-1.5 text-foot-muted">{site.address}</li>
          </Column>
        </div>
      </div>
      {/* Room is left at the end of this row for the WhatsApp button. */}
      <div className="wrap flex flex-wrap gap-x-8 gap-y-1 border-t border-white/15 pt-5 pr-16 pb-9 text-base text-foot-muted sm:pr-44">
        <a href={site.parent.href} {...newTab} className="font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">{site.parent.text}</a>
        <span>© {new Date().getFullYear()} {site.company}</span>
      </div>
    </footer>
  )
}
