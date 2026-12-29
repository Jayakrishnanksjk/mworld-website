import { useRef } from 'react'
import alSajKitchen from '../assets/logos/al-saj-kitchen.svg'
import aryaasPark from '../assets/logos/aryaas-park.svg'
import aryaasRegent from '../assets/logos/aryaas-regent.png'
import grabzo from '../assets/logos/grabzo.svg'
import htl from '../assets/logos/htl.svg'
import mather from '../assets/logos/mather-jewellers.svg'
import matherStore from '../assets/logos/mather-store.png'
import naxose from '../assets/logos/naxose.png'
import nool from '../assets/logos/nool.svg'
import rsBrothers from '../assets/logos/rs-brothers.png'
import supremePlaza from '../assets/logos/supreme-plaza.svg'
import transAsia from '../assets/logos/trans-asia.svg'
import vendEats from '../assets/logos/vendeats.svg'
import { projects } from '../data/projects.js'
import { gsap, MOTION, useGSAP } from '../hooks/motion.js'
import { Link } from '../hooks/useRouter.jsx'

const SPEED = 80 // pixels a second

// White logos, each with the height that makes them look the same size.
// A project without one shows its name instead.
const logos = {
  grabzo: [grabzo, 60],
  nool: [nool, 44],
  'mather-store': [matherStore, 64],
  vendeats: [vendEats, 34],
  'htl-aircon': [htl, 38],
  'mather-jewellers': [mather, 64],
  'trans-asia-group': [transAsia, 50],
  'aryaas-regent': [aryaasRegent, 50],
  'rs-brothers': [rsBrothers, 54],
  'supreme-plaza': [supremePlaza, 60],
  'al-saj-kitchen': [alSajKitchen, 68],
  'aryaas-park': [aryaasPark, 34],
}

const extraBrands = [
  { slug: 'naxose', name: 'Naxose', src: naxose, height: 56, href: '/work' },
]

function Logos({ copy }) {
  return (
    <ul aria-hidden={copy} inert={copy} className={`flex shrink-0 items-center ${copy ? 'motion-reduce:hidden' : ''}`}>
      {projects.filter((p) => p.slug !== 'mstream').map((p) => {
        const [src, height] = logos[p.slug] ?? []
        return (
          <li key={p.slug} className="mr-[clamp(40px,4.6vw,72px)] shrink-0">
            <Link
              href={`/work/${p.slug}`}
              aria-label={`${p.name}, ${p.made.toLowerCase()}`}
              className="flex h-18 items-center rounded-lg outline-offset-[-3px] outline-white transition-opacity hover:opacity-75"
            >
              {src ? (
                <img src={src} alt="" style={{ height }} className="w-auto max-w-none max-sm:scale-90" />
              ) : (
                <span className="font-display text-[30px] leading-none font-extrabold tracking-[-.02em] whitespace-nowrap">{p.name}</span>
              )}
            </Link>
          </li>
        )
      })}
      {extraBrands.map((b) => (
        <li key={b.slug} className="mr-[clamp(40px,4.6vw,72px)] shrink-0">
          <Link
            href={b.href}
            aria-label={b.name}
            className="flex h-18 items-center rounded-lg outline-offset-[-3px] outline-white transition-opacity hover:opacity-75"
          >
            <img src={b.src} alt="" style={{ height: b.height }} className="w-auto max-w-none max-sm:scale-90" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

/**
 * The logos of everyone we've designed for, in a row that never ends: two equal
 * sets slide by one set's width, then start again unseen. It slows down under
 * the pointer so a logo is easy to click, and stops only for keyboard focus.
 */
export default function ClientStrip() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const nav = root.current
        const strip = nav.querySelector('[data-strip]')
        const roll = gsap.fromTo(strip, { xPercent: 0 }, { xPercent: -50, duration: 1, ease: 'none', repeat: -1 })
        let rate = 0
        const pace = (share) => gsap.to(roll, { timeScale: rate * share, duration: 0.5, overwrite: true })
        const slow = (e) => e.pointerType === 'mouse' && pace(0.35)
        const go = () => pace(1)
        const stop = (e) => e.target.matches(':focus-visible') && pace(0)

        // Logos load after the page, so the speed follows the row's real width.
        const measure = new ResizeObserver(() => {
          rate = SPEED / (strip.scrollWidth / 2)
          roll.timeScale(rate)
        })
        measure.observe(strip)
        nav.addEventListener('pointerenter', slow)
        nav.addEventListener('pointerleave', go)
        nav.addEventListener('focusin', stop)
        nav.addEventListener('focusout', go)
        return () => {
          measure.disconnect()
          nav.removeEventListener('pointerenter', slow)
          nav.removeEventListener('pointerleave', go)
          nav.removeEventListener('focusin', stop)
          nav.removeEventListener('focusout', go)
        }
      })
    },
    { scope: root },
  )

  return (
    <nav ref={root} aria-label="Projects" className="wrap pb-7 lg:pb-9">
      <div className="items-center gap-x-10 border-t border-white/25 pt-6 lg:flex lg:pt-7">
        <p className="shrink-0 text-[19px] leading-snug font-bold lg:max-w-[13ch]">Businesses we’ve designed for</p>
        <div className="mt-2 min-w-0 flex-1 overflow-clip [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] motion-reduce:overflow-x-auto lg:mt-0">
          <div data-strip className="flex w-max will-change-transform">
            <Logos copy={false} />
            <Logos copy />
          </div>
        </div>
      </div>
    </nav>
  )
}
