import { useRef } from 'react'
import BuildStage from './BuildStage.jsx'
import Words from './Words.jsx'
import { services } from '../data/site.js'
import { buildTimeline } from './buildTimeline.js'
import { gsap, MOTION, useGSAP, WIDE } from '../hooks/motion.js'

/**
 * A tall section with a stage that stays in view. Scrolling plays the build:
 * loose parts become a website, then the same parts become an app. It starts
 * before the stage locks in place and finishes after it lets go, and something
 * is always moving in between, so scrolling never feels stuck.
 */
export default function Services({ title = 'What we build' }) {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: MOTION, wide: WIDE, glides: '(hover: hover) and (pointer: fine)' }, ({ conditions: { motion, wide, glides } }) => {
        if (!motion) return
        // With a mouse, page scrolling is already smoothed (useSmoothScroll), and a
        // second delay on top would fight it. Touch scrolling needs its own.
        buildTimeline({
          wide,
          scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 80%', scrub: glides ? true : 0.5 },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="services" className="relative mt-[clamp(64px,8vw,120px)] motion-safe:h-[300svh] motion-safe:[scroll-margin-top:calc(-50svh-88px)]">
      <div className="overflow-clip motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
        <div className="wrap grid h-full content-center gap-y-6 pt-20 pb-6 lg:grid-cols-[minmax(0,.62fr)_minmax(0,1fr)] lg:items-center lg:gap-x-[clamp(32px,4vw,72px)]">
          <div>
            <h2 className="font-sans text-xl font-bold tracking-normal text-muted">{title}</h2>
            <div className="mt-4 grid gap-10 motion-safe:gap-0 lg:mt-6">
              {Object.entries(services).map(([key, s]) => (
                <div key={key} data-service={key} className="[&_[data-word]]:will-change-transform [&_p]:will-change-[transform,opacity] motion-safe:[grid-area:1/1]">
                  <h3 className="text-[clamp(56px,7vw,108px)]"><Words>{s.name}</Words></h3>
                  <p className="mt-4 max-w-[34ch] text-[clamp(17px,1.5vw,20px)] text-muted lg:mt-6">{s.text}</p>
                </div>
              ))}
            </div>
            <div aria-hidden="true" className="mt-6 hidden gap-2 motion-safe:flex lg:mt-9">
              {['website', 'app'].map((key) => (
                <span key={key} className="h-1 w-16 overflow-clip rounded-full bg-text/15">
                  <i data-progress={key} className="block size-full origin-left scale-x-0 rounded-full bg-brand will-change-transform" />
                </span>
              ))}
            </div>
          </div>
          <BuildStage />
        </div>
      </div>
    </section>
  )
}
