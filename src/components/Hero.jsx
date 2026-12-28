import { useRef } from 'react'
import Button from './Button.jsx'
import ClientStrip from './ClientStrip.jsx'
import HeroScreens from './HeroScreens.jsx'
import { price, readyIn } from '../data/offer.js'
import { headlines } from '../data/projects.js'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../hooks/motion.js'

const HOLD = 2.9 // seconds each project stays
const ROUNDS = 3 // times through the list before it rests on the first project

const LINES = ['Websites and', 'apps that bring', 'you customers.']

function Line({ children }) {
  return (
    <span className="-mb-[.16em] block overflow-y-clip pb-[.16em]">
      <span data-line className="block">{children}</span>
    </span>
  )
}

/** The headline, beside one real project at a time. */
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

        // Arriving
        gsap
          .timeline({ onComplete: queue })
          .fromTo('[data-line]', { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.09, ease: 'power4.out' }, 0.1)
          .fromTo('[data-after]', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, stagger: 0.1 }, 0.7)
          .fromTo(disc, { scale: 0 }, { scale: 1, duration: 1.1, ease: 'power3.out' }, 0.15)
          .fromTo('[data-hero=web]', { xPercent: 45, rotationY: -48, autoAlpha: 0 }, { xPercent: 0, rotationY: 0, autoAlpha: 1, duration: 1.4, ease: 'power3.out' }, 0.3)
          .fromTo('[data-hero=phone]', { yPercent: 70, rotationZ: 10, autoAlpha: 0 }, { yPercent: 0, rotationZ: 0, autoAlpha: 1, duration: 1.2, ease: 'power3.out' }, 0.6)

        // Leaving: the words lift away while the screens turn to face the visitor.
        gsap
          .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.25 } })
          .fromTo('[data-say]', { y: 0 }, { y: -80 }, 0)
          .fromTo('[data-scene]', { rotationY: -17, rotationX: 7, y: 0 }, { rotationY: 0, rotationX: 0, y: 40 }, 0)

        // Rest while out of sight.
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
    <section ref={root} id="home" className="overflow-clip bg-stage text-white">
      <div className="wrap grid grid-cols-1 items-center gap-y-2 pb-10 lg:min-h-[min(calc(100svh-204px),760px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-x-[clamp(24px,3.5vw,64px)] lg:pb-0">
        <div data-say className="pt-9 pb-6 lg:py-12">
          <h1 className="text-[clamp(44px,13.6vw,92px)] leading-[.98] whitespace-nowrap lg:text-[clamp(64px,6.6vw,92px)]">
            <span className="sr-only">Websites and apps that bring you customers</span>
            <span aria-hidden="true">
              {LINES.map((line) => (
                <Line key={line}>{line}</Line>
              ))}
            </span>
          </h1>
          <p data-after className="mt-8 mb-8 max-w-[34ch] text-[19px] leading-normal font-bold lg:mt-10 lg:text-[24px] lg:font-medium">
            We design and build them with you, from the first sketch to launch day.
          </p>
          <div data-after className="flex flex-wrap gap-3">
            <Button variant="invert" href="/quote">Get a quote</Button>
            <Button href="/work">See our work</Button>
          </div>
          <p data-after className="mt-6 text-[19px] leading-snug font-bold">Business websites from {price}, ready in {readyIn}.</p>
        </div>
        <HeroScreens />
      </div>
      <div data-after>
        <ClientStrip />
      </div>
    </section>
  )
}
