import Logo from './Logo.jsx'
import Button from './Button.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { Link, useRouter } from '../hooks/useRouter.jsx'

const links = [
  { label: 'Work', href: '/work' },
  { label: 'What we build', href: '/services' },
]

export default function Header() {
  const { pathname } = useRouter()

  return (
    <header className="sticky top-0 z-20 bg-ink/95">
      <div className="wrap flex h-17 items-center gap-3 sm:gap-8 md:h-19">
        <Link href="/" className="rounded-lg">
          <Logo className="h-8 w-28 sm:h-9 sm:w-32" />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-3.5 py-2.5 text-base font-semibold transition-colors ${active ? 'text-text' : 'text-muted hover:text-text'}`}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2.5 md:ml-0">
          <ThemeToggle />
          <Button href="/quote" className="min-h-[46px] px-3.5 text-base sm:px-[18px]">
            Get a quote
          </Button>
        </div>
      </div>
    </header>
  )
}
