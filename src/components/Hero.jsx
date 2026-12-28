import { useRef } from 'react'
import Button from './Button.jsx'
import HeroScreens from './HeroScreens.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { offer, price, readyIn } from '../data/offer.js'
import { headlines } from '../data/projects.js'
import { whatsappLink } from '../data/site.js'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../hooks/motion.js'
import { Link } from '../hooks/useRouter.jsx'

const HOLD = 2.9
const ROUNDS = 3

const LINES = ['Websites & apps', 'built to sell.']

const QUICK_LINKS = [
  { label: 'Group Shopping', href: '/solutions/group-shopping' },
  { label: 'Multi-Shop', href: '/solutions/multi-shop' },
  { label: 'Delivery Partner App', href: '/solutions/delivery-app' },
  { label: 'Billing & WhatsApp API', href: '/solutions/integrations' },
]

const GUARANTEES = [
  `Websites from ${price} in ${readyIn}`,
  '0% sales commission',
  '98+ Speed & Google SEO',
]

function Line({ children }) {
  return (
    <span className="-mb-[.16em] block overflow-y-clip pb-[.16em]">
      <span data-line className="block">{children}</span>
    </span>
  )
}

/** High-converting marketing hero paired with the live 3D device showcase. */
export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const all = (sel) => gsap.utils.toArray(sel, root.current)
        const [disc] = all('[data-disc]')
        const backs = all('[data-back]')
        const phones = all('[data-phone]')
        let now = 0
        let changes = 0
        let step = null

        gsap.set(phones.slice(1), { yPercent: 101, visibility: 'visible' })
        gsap.set(phones[0], { yPercent: 0 })
        backs.forEach((b, i) => gsap.set(b, { autoAlpha: i ? 0 : 1, xPercent: 0, rotationY: 0 }))

        const change = () => {
          const next = (now + 1) % headlines.length
          step = gsap
            .timeline({ onComplete: queue })
            .to(disc, { scale: 0.82, duration: 0.35, ease: 'power2.in' }, 0)
            .to(disc, { scale: 1, duration: 0.7, ease: 'power3.out' }, 0.35)
            .to(backs[now], { xPercent: 22, rotationY: 32, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 0)
            .set(backs[now], { xPercent: 0 }, 0.55)
            .fromTo(backs[next], { xPercent: 22, rotationY: -32, autoAlpha: 0 }, { xPercent: 0, rotationY: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' }, 0.42)
            .to(phones[now], { yPercent: -101, duration: 0.8, ease: 'power3.inOut' }, 0.17)
            .fromTo(phones[next], { yPercent: 101 }, { yPercent: 0, duration: 0.8, ease: 'power3.inOut' }, 0.17)
          now = next
          changes += 1
        }
        function queue() {
          step = headlines.length > 1 && changes < ROUNDS * headlines.length ? gsap.delayedCall(HOLD, change) : null
        }

        gsap
          .timeline({ onComplete: queue })
          .fromTo('[data-line]', { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.09, ease: 'power4.out' }, 0.1)
          .fromTo('[data-after]', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, stagger: 0.08 }, 0.6)
          .fromTo(disc, { scale: 0 }, { scale: 1, duration: 1.1, ease: 'power3.out' }, 0.15)
          .fromTo('[data-hero=web]', { xPercent: 45, rotationY: -48, autoAlpha: 0 }, { xPercent: 0, rotationY: 0, autoAlpha: 1, duration: 1.4, ease: 'power3.out' }, 0.3)
          .fromTo('[data-hero=phone]', { yPercent: 70, rotationZ: 10, autoAlpha: 0 }, { yPercent: 0, rotationZ: 0, autoAlpha: 1, duration: 1.2, ease: 'power3.out' }, 0.6)

        gsap
          .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.25 } })
          .fromTo('[data-say]', { y: 0 }, { y: -80 }, 0)
          .fromTo('[data-scene]', { rotationY: -17, rotationX: 7, y: 0 }, { rotationY: 0, rotationX: 0, y: 40 }, 0)

        const section = root.current
        const pause = () => step?.pause()
        const resume = () => step?.resume()
        const watch = ScrollTrigger.create({ trigger: section, start: 'top bottom', end: 'bottom 25%', onLeave: pause, onEnterBack: resume })
        const turnX = gsap.quickTo('[data-lean]', 'rotationX', { duration: 0.9 })
        const turnY = gsap.quickTo('[data-lean]', 'rotationY', { duration: 0.9 })
        const lean = (e) => {
          turnY((e.clientX / window.innerWidth - 0.5) * 8)
          turnX((0.5 - e.clientY / window.innerHeight) * 6)
        }
        section.addEventListener('pointermove', lean, { passive: true })

        return () => {
          step?.kill()
          watch.kill()
          section.removeEventListener('pointermove', lean)
        }
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="home" className="relative overflow-clip bg-stage text-white">
      {/* Subtle atmospheric glow for modern depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 size-[520px] rounded-full bg-white/10 blur-[120px]"
      />
      <div className="wrap relative grid grid-cols-1 items-center gap-y-2 pb-10 lg:min-h-[min(calc(100svh-76px),860px)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.96fr)] lg:gap-x-[clamp(24px,3.5vw,60px)] lg:pb-0">
        <div data-say className="pt-9 pb-6 lg:py-12">
          <div data-after className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-sm font-extrabold tracking-wide backdrop-blur-sm">
              <span className="size-2 rounded-full bg-[#25d366]" />
              Kerala’s High-Growth Web, App &amp; Commerce Studio
            </span>
            {offer && (
              <Link
                href="/pricing"
                className="rounded-full bg-[#ffc933] px-3.5 py-1.5 text-xs font-extrabold text-[#081a3a] transition hover:brightness-105"
              >
                {offer.name}: From {price} →
              </Link>
            )}
          </div>

          <h1 className="text-[clamp(48px,12.5vw,92px)] leading-[.96] whitespace-nowrap lg:text-[clamp(64px,6.4vw,92px)]">
            <span className="sr-only">Websites and apps built to sell</span>
            <span aria-hidden="true">
              {LINES.map((line) => (
                <Line key={line}>{line}</Line>
              ))}
            </span>
          </h1>

          <p data-after className="mt-6 mb-7 max-w-[46ch] text-[18px] leading-relaxed font-semibold text-white/92 lg:mt-7 lg:text-[21px] lg:font-medium">
            We build blazing-fast websites, e-commerce stores, and Android &amp; iOS apps supercharged with{' '}
            <strong className="font-extrabold text-white">UPI payments, WhatsApp automation, Group Shopping, Multi-Shop, Delivery Partner apps &amp; seamless billing integration</strong>.
          </p>

          {/* Primary conversion CTAs */}
          <div data-after className="flex flex-wrap items-center gap-3">
            <Button variant="invert" href="/quote" className="min-h-[58px] px-7 shadow-[0_14px_34px_rgba(4,12,30,.28)]">
              Get my free quote
              <Icon name="arrowRight" className="size-5" />
            </Button>
            <Button
              href={whatsappLink('Hi 1000X, I’d like a free consultation for my website, app, or e-commerce project.')}
              target="_blank"
              rel="noopener"
              className="min-h-[58px] border-white/40 bg-white/10 px-6 text-white backdrop-blur-sm hover:border-white hover:bg-white/20"
            >
              <WhatsAppIcon className="size-5 text-[#25d366]" />
              WhatsApp us now
            </Button>
          </div>

          {/* Marketing trust & value guarantees */}
          <ul data-after className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-bold text-white/90">
            {GUARANTEES.map((g) => (
              <li key={g} className="inline-flex items-center gap-1.5">
                <Icon name="check" className="size-4 text-[#ffc933]" />
                <span>{g}</span>
              </li>
            ))}
          </ul>

          {/* Quick drill-down pills */}
          <div data-after className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/15 pt-5">
            <span className="mr-1 text-xs font-extrabold tracking-wider text-white/75 uppercase">Explore:</span>
            {QUICK_LINKS.map((q) => (
              <Link
                key={q.href}
                href={q.href}
                className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-sm font-bold transition hover:bg-white/22"
              >
                {q.label} →
              </Link>
            ))}
          </div>
        </div>
        <HeroScreens />
      </div>
    </section>
  )
}
