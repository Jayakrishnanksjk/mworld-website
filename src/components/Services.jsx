import { useRef } from 'react'
import BuildStage from './BuildStage.jsx'
import Button from './Button.jsx'
import Words from './Words.jsx'
import { Icon } from './Icons.jsx'
import { services } from '../data/site.js'
import { buildTimeline } from './buildTimeline.js'
import { gsap, MOTION, useGSAP, WIDE } from '../hooks/motion.js'

const phaseChips = {
  website: ['98+ Speed & SEO', 'Responsive & Blog', 'UPI & WhatsApp'],
  app: ['Android & iOS', 'Group & Multi-Shop', 'Delivery & Billing Sync'],
}

const phaseLabels = [
  { key: 'website', num: '01', label: 'Websites & Stores' },
  { key: 'app', num: '02', label: 'Mobile Apps & Sync' },
]

/**
 * Sticky scroll-driven showcase: loose UI parts assemble into a fast website,
 * morph into a mobile app, and complete an order with UPI, WhatsApp & Tally sync.
 */
export default function Services() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: MOTION, wide: WIDE }, ({ conditions: { motion, wide } }) => {
        if (!motion) return
        buildTimeline({
          wide,
          scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 80%', scrub: 0.25 },
        })
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="services"
      className="relative mt-[clamp(64px,8vw,120px)] border-y border-line bg-surface/45 motion-safe:h-[240svh] motion-safe:[scroll-margin-top:calc(-45svh-88px)]"
    >
      <div className="overflow-clip motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
        <div className="wrap grid h-full content-center gap-y-6 pt-20 pb-8 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1fr)] lg:items-center lg:gap-x-[clamp(32px,4vw,68px)]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/12 px-3.5 py-1 text-xs font-extrabold tracking-widest text-brand uppercase">
              <span className="size-1.5 rounded-full bg-brand" />
              What we build · One shared engine
            </span>

            <div className="mt-5 grid gap-10 motion-safe:gap-0 lg:mt-6">
              {Object.entries(services).map(([key, s]) => (
                <div key={key} data-service={key} className="motion-safe:[grid-area:1/1]">
                  <h2 className="text-[clamp(52px,6.4vw,96px)] leading-[.96]">
                    <Words>{s.name}</Words>
                  </h2>
                  <p className="mt-4 max-w-[38ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-muted lg:mt-5">
                    {s.text}
                  </p>
                  <ul data-chips className="mt-5 flex flex-wrap gap-2">
                    {phaseChips[key].map((chip) => (
                      <li
                        key={chip}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink px-3.5 py-1.5 text-xs font-bold text-text"
                      >
                        <Icon name="check" className="size-3.5 text-brand" />
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Named phase progress indicators */}
            <div aria-hidden="true" className="mt-7 hidden gap-4 motion-safe:grid sm:grid-cols-2 lg:mt-8">
              {phaseLabels.map(({ key, num, label }) => (
                <div key={key} className="rounded-2xl border border-line bg-ink/80 px-3.5 py-2.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold">
                    <span className="text-brand">{num}</span>
                    <span className="text-text">{label}</span>
                  </div>
                  <span className="mt-2 block h-1.5 w-full overflow-clip rounded-full bg-text/12">
                    <i data-progress={key} className="block size-full origin-left scale-x-0 rounded-full bg-brand" />
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/solutions" variant="primary" className="min-h-12 px-5 text-base">
                Explore all solutions
                <Icon name="arrowRight" className="size-4" />
              </Button>
              <Button href="/quote" className="min-h-12 px-5 text-base">Get a quote</Button>
            </div>
          </div>

          <BuildStage />
        </div>
      </div>
    </section>
  )
}
