import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { site, telLink, whatsappLink } from '../data/site.js'
import { Link, useRouter } from '../hooks/useRouter.jsx'

export const links = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'What we build', href: '/solutions' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
]

/** True while the opening screen is behind the header. */
function useOverHero(pathname) {
  const [over, setOver] = useState(pathname === '/')

  useEffect(() => {
    const hero = document.getElementById('home')
    if (!hero) {
      setOver(false)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setOver(entry.isIntersecting), { rootMargin: '-76px 0px 0px 0px' })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [pathname])

  return over
}

export default function Header() {
  const { pathname } = useRouter()
  const [open, setOpen] = useState(false)
  const over = useOverHero(pathname) && !open

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 768px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  const close = () => setOpen(false)
  const current = (href) => {
    if (href === '/') return pathname === '/' ? 'page' : undefined
    if (href === '/solutions' && (pathname === '/services' || pathname.startsWith('/solutions'))) return 'page'
    return pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined
  }

  return (
    <header
      className={`sticky top-0 z-20 border-b transition-colors duration-300 ${over ? 'border-white/20 bg-stage/90 text-white' : 'border-line bg-ink/90 text-text'} ${open ? 'bg-ink' : 'backdrop-blur-lg'}`}
    >
      <div className="wrap grid h-17 grid-cols-[1fr_auto] items-center gap-4 md:h-19 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={close} className={`justify-self-start rounded-md outline-current transition-colors duration-300 ${over ? '' : 'text-brand'}`}>
          <Logo className="h-7 w-auto sm:h-8" />
        </Link>

        <nav aria-label="Main" className="hidden gap-0.5 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={current(l.href)}
              className={`rounded-full px-2 py-2 text-[18px] font-bold whitespace-nowrap outline-current transition-colors hover:bg-current/10 lg:px-3 lg:text-[19px] ${over ? 'aria-[current=page]:bg-[#154fa6]' : 'aria-[current=page]:bg-current/14'}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 justify-self-end">
          <a href={telLink} className="mr-2 hidden rounded-md text-[19px] font-bold whitespace-nowrap decoration-2 underline-offset-6 outline-current hover:underline xl:block">
            {site.phone}
          </a>
          <ThemeToggle />
          <Button href="/quote" variant={over ? 'invert' : 'primary'} className="min-h-[46px] px-5.5 text-[17px] whitespace-nowrap max-md:hidden">
            Get a quote
          </Button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="grid size-[46px] place-items-center rounded-full border-2 border-current/45 outline-current transition-colors hover:border-current md:hidden"
          >
            <span className="grid w-[18px] gap-[5px]">
              <i className={`h-0.5 rounded-full bg-current transition-transform duration-250 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <i className={`h-0.5 rounded-full bg-current transition-transform duration-250 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="menu" className="absolute inset-x-0 top-full max-h-[calc(100svh-68px)] overflow-y-auto border-b border-line bg-ink pb-6 shadow-[0_24px_40px_rgba(4,12,30,.25)] md:hidden">
          <nav aria-label="Menu" className="wrap">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={close} aria-current={current(l.href)} className="flex min-h-14 items-center border-b border-line text-xl font-bold aria-[current=page]:text-brand">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="wrap mt-5 grid gap-3">
            <Button href={whatsappLink()} target="_blank" rel="noopener" onClick={close}><WhatsAppIcon />Chat on WhatsApp</Button>
            <Button href="/quote" variant="primary" onClick={close}>Get a quote</Button>
          </div>
        </div>
      )}
    </header>
  )
}
