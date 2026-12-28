import { useRef, useState } from 'react'
import Devices, { SCREEN_TIME } from './Devices.jsx'
import Words from './Words.jsx'
import { projects } from '../data/projects.js'
import { Link } from '../hooks/useRouter.jsx'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../hooks/motion.js'

// Seconds per project until the visitor takes over: long enough to see every phone screen.
const showFor = ({ phones }) => Math.max(6, phones.length * (SCREEN_TIME / 1000) + 1)
const wrapIndex = gsap.utils.wrap(0, projects.length)

/**
 * One full-screen showcase. Each project has a dot;
 * choosing a project grows its dot until the colour fills the section, and
 * its website and phone swing in. It moves on by itself until someone picks,
 * and waits while the pointer or keyboard is inside.
 */
export default function Work() {
  const root = useRef(null)
  const flood = useRef(null)
  const change = useRef(null) // the running transition
  const timer = useRef(null) // the countdown to the next project
  const shown = useRef(0)
  const swipe = useRef(null)
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [held, setHeld] = useState(false)

  useGSAP(
    () => {
      const all = (sel) => gsap.utils.toArray(sel, root.current)
      all('[data-panel]').forEach((p, i) => gsap.set(p, { autoAlpha: i === shown.current ? 1 : 0 }))
      gsap.set(root.current, { backgroundColor: projects[shown.current].colour })

      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        // Arriving: the first colour rises out of the blue as one wide curve.
        gsap.fromTo(
          '[data-field]',
          { clipPath: 'ellipse(120% 25% at 50% 100%)' },
          { clipPath: 'ellipse(120% 114% at 50% 100%)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 25%', scrub: 0.2 } },
        )
        gsap.fromTo(
          '[data-tilt]',
          { y: 140, rotationX: 24 },
          { y: 0, rotationX: 0, ease: 'power1.out', scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top 10%', scrub: 0.2 } },
        )

        // The devices turn slightly towards the pointer.
        const turn = gsap.quickTo('[data-tilt]', 'rotationY', { duration: 0.9 })
        const follow = (e) => turn((e.clientX / window.innerWidth - 0.5) * 9)
        root.current.addEventListener('pointermove', follow, { passive: true })

        const section = root.current
        const visible = ScrollTrigger.create({
          trigger: section,
          start: 'top 45%',
          end: 'bottom 55%',
          onToggle: ({ isActive }) => {
            timer.current?.paused(!isActive)
            setInView(isActive)
          },
        })
        countdown(!visible.isActive)
        return () => {
          section.removeEventListener('pointermove', follow)
          timer.current?.kill()
          timer.current = null
        }
      })
      return () => change.current?.kill()
    },
    { scope: root },
  )

  function bar(i) {
    return root.current.querySelectorAll('[data-bar]')[i]
  }

  // Plain function on purpose: it also runs during set-up, and its tween is
  // killed by hand in the clean-up above.
  function countdown(paused = false) {
    timer.current?.kill()
    timer.current = gsap.fromTo(
      bar(shown.current),
      { scaleX: 0 },
      { scaleX: 1, duration: showFor(projects[shown.current]), ease: 'none', paused, onComplete: () => show(shown.current + 1, true) },
    )
  }

  const stopTimer = () => {
    timer.current?.kill()
    timer.current = null
    gsap.set(root.current.querySelectorAll('[data-bar]'), { scaleX: 0 })
  }

  // The visitor has picked something, so stop moving on by itself.
  const takeOver = (index = shown.current) => {
    stopTimer()
    gsap.set(bar(index), { scaleX: 1 })
  }

  // Not wrapped in contextSafe: the countdown calls this from inside its own
  // GSAP context, and nesting the two makes a loop that breaks leaving the page.
  function show(to, auto = false) {
    if (!root.current) return
    const next = wrapIndex(to)
    const prev = shown.current
    if (!auto) takeOver(next)
    if (next === prev) return
    change.current?.progress(1)
    shown.current = next
    setActive(next)

    const panels = root.current.querySelectorAll('[data-panel]')
    const [out, into] = [panels[prev], panels[next]]
    const colour = projects[next].colour

    if (!window.matchMedia(MOTION).matches) {
      gsap.set(out, { autoAlpha: 0 })
      gsap.set(into, { autoAlpha: 1 })
      gsap.set([root.current, root.current.querySelector('[data-field]')], { backgroundColor: colour })
      return
    }

    // Start the flood at the chosen dot.
    const box = flood.current.getBoundingClientRect()
    const dot = root.current.querySelectorAll('[data-dot]')[next].getBoundingClientRect()
    const x = dot.left + dot.width / 2 - box.left
    const y = dot.top + dot.height / 2 - box.top
    const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y)) + 10
    const way = next === wrapIndex(prev + 1) ? 1 : -1
    const part = (panel, sel) => panel.querySelectorAll(sel)

    if (auto) gsap.set(bar(prev), { scaleX: 0 })
    change.current = gsap
      .timeline({
        onComplete: () => {
          // The visitor may have left the page while the colour was changing.
          if (auto && root.current) countdown(!ScrollTrigger.isInViewport(root.current, 0.3))
        },
      })
      .set(flood.current, { backgroundColor: colour, autoAlpha: 1 }, 0)
      .fromTo(flood.current, { clipPath: `circle(${dot.width / 2}px at ${x}px ${y}px)` }, { clipPath: `circle(${reach}px at ${x}px ${y}px)`, duration: 0.95, ease: 'power2.inOut' }, 0)
      .to(part(out, '[data-device=web]'), { xPercent: -18 * way, rotationY: 34 * way, autoAlpha: 0, duration: 0.42, ease: 'power2.in' }, 0)
      .to(part(out, '[data-device=phone]'), { yPercent: 40, autoAlpha: 0, duration: 0.36, ease: 'power2.in' }, 0.05)
      .to(part(out, '[data-copy]'), { autoAlpha: 0, y: -14, duration: 0.3, ease: 'power2.in' }, 0)
      .to(part(out, '[data-word]'), { yPercent: -115, duration: 0.4, ease: 'power2.in' }, 0)
      .set(out, { autoAlpha: 0 }, 0.47)
      .set(into, { autoAlpha: 1 }, 0.47)
      .fromTo(part(into, '[data-word]'), { yPercent: 115 }, { yPercent: 0, duration: 0.8, ease: 'power4.out' }, 0.5)
      .fromTo(part(into, '[data-copy]'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.07 }, 0.62)
      .fromTo(part(into, '[data-device=web]'), { xPercent: 26 * way, rotationY: -38 * way, autoAlpha: 0 }, { xPercent: 0, rotationY: 0, autoAlpha: 1, duration: 0.95, ease: 'power3.out' }, 0.47)
      .fromTo(part(into, '[data-device=phone]'), { yPercent: 55, rotationZ: 9 * way, autoAlpha: 0 }, { yPercent: 0, rotationZ: 0, autoAlpha: 1, duration: 0.95, ease: 'power3.out' }, 0.62)
      .set(root.current, { backgroundColor: colour }, 0.96)
      .set('[data-field]', { backgroundColor: colour }, 0.96)
      .set(flood.current, { autoAlpha: 0 }, 0.98)
  }

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = wrapIndex(shown.current + step)
    show(next)
    e.currentTarget.querySelectorAll('[role=tab]')[next].focus()
  }

  const hold = (paused) => () => {
    setHeld(paused)
    if (timer.current && !change.current?.isActive()) timer.current.paused(paused)
  }

  return (
    <section
      ref={root}
      id="work"
      style={{ color: projects[active].ink }}
      className="relative z-1 scroll-mt-[-12px] overflow-clip transition-colors duration-300 delay-200"
      onPointerEnter={hold(true)}
      onPointerLeave={hold(false)}
      onFocus={hold(true)}
      onBlur={hold(false)}
    >
      <div className="absolute inset-0 bg-stage" />
      <div data-field style={{ backgroundColor: projects[0].colour }} className="absolute inset-0" />
      <div ref={flood} className="invisible absolute inset-0" />

      <div className="wrap relative flex min-h-[calc(100svh-68px)] flex-col gap-6 pt-9 pb-7 md:min-h-[calc(100svh-76px)] lg:pb-9">
        <div className="flex items-center justify-between gap-6 text-[clamp(20px,1.7vw,26px)]">
          <h2 className="tracking-[-0.02em]">Our work</h2>
          <Link href="/work" className="text-lg font-bold underline decoration-current/40 decoration-2 underline-offset-6 outline-current hover:decoration-current">See all {projects.length}</Link>
        </div>

        <div
          className="grid flex-1 touch-pan-y"
          onTouchStart={(e) => (swipe.current = e.touches[0])}
          onTouchEnd={(e) => {
            const start = swipe.current
            const end = e.changedTouches[0]
            const dx = end.clientX - start.clientX
            if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(end.clientY - start.clientY)) show(shown.current + (dx < 0 ? 1 : -1))
          }}
        >
          {projects.map((p, i) => (
            <article
              key={p.name}
              id={`work-${i}`}
              data-panel
              role="tabpanel"
              aria-labelledby={`work-tab-${i}`}
              className="flex flex-col justify-center gap-7 [grid-area:1/1] lg:grid lg:grid-cols-[minmax(0,.62fr)_minmax(0,1.38fr)] lg:items-center lg:gap-[clamp(32px,4vw,72px)]"
            >
              <div className="order-2 lg:order-1">
                <h3 className={p.name.length > 9 ? 'text-[clamp(50px,6.2vw,96px)]' : 'text-[clamp(56px,7.4vw,116px)]'}><Words>{p.name}</Words></h3>
                <p data-copy className="mt-3 max-w-[34ch] text-[clamp(17px,1.4vw,20px)] leading-normal lg:mt-6">{p.text}</p>
                <p data-copy className="mt-2.5 text-base opacity-80 lg:mt-4">{p.made}</p>
                <p data-copy className="mt-3 flex flex-wrap gap-x-7 lg:mt-6">
                  <Link href={`/work/${p.slug}`} className="inline-flex min-h-11 items-center border-b-2 font-bold outline-current">About this project</Link>
                  {p.link && (
                    <a href={p.link.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center border-b-2 border-current/35 font-bold outline-current transition-colors hover:border-current">
                      {p.link.label}
                    </a>
                  )}
                </p>
              </div>
              <div className="order-1 [perspective:1500px] lg:order-2">
                <div data-tilt className="[transform-style:preserve-3d]">
                  <Devices project={p} playing={active === i && inView && !held} active={active === i} onTake={takeOver} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* One dot per project. The current one opens to show its name, the others show theirs on hover. */}
        <div className="flex items-center gap-8">
          <div role="tablist" aria-label="Choose a project" onKeyDown={onKeyDown} className="-ml-1 flex items-center sm:-ml-2">
            {projects.map((p, i) => {
              const on = active === i
              return (
                <button
                  key={p.name}
                  id={`work-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-label={p.name}
                  aria-selected={on}
                  aria-controls={`work-${i}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => show(i)}
                  className="group relative flex min-h-12 items-center rounded-lg px-1 font-bold outline-current sm:px-2"
                >
                  <span
                    data-dot
                    style={{ backgroundColor: p.colour }}
                    className={`size-3.5 shrink-0 rounded-full border-2 border-current transition-transform duration-300 ease-soft sm:size-5 ${on ? '' : 'group-hover:scale-125'}`}
                  />
                  <span className={`grid transition-[grid-template-columns] duration-500 ease-soft motion-reduce:transition-none ${on ? 'grid-cols-[1fr]' : 'grid-cols-[0fr]'}`}>
                    <span className="min-w-0 overflow-clip whitespace-nowrap">
                      <span className="block pl-2 text-[15px] sm:hidden">{p.tab ?? p.name}</span>
                      <span className="hidden pr-2 pl-3 text-lg sm:block">{p.name}</span>
                    </span>
                  </span>
                  <span className={`absolute inset-x-1 bottom-0 h-[3px] overflow-clip rounded-full transition-colors sm:inset-x-2 ${on ? 'bg-current/25' : ''}`}>
                    <i data-bar className="block size-full origin-left scale-x-0 rounded-full bg-current" />
                  </span>
                  {!on && (
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: projects[active].ink, color: projects[active].colour }}
                      className="pointer-events-none absolute bottom-full left-1/2 hidden -translate-x-1/2 rounded-lg px-3 py-1.5 text-[15px] whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block"
                    >
                      {p.name}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="hidden shrink-0 gap-2.5 sm:flex">
            {[
              ['Previous project', -1, 'M15 5l-7 7 7 7'],
              ['Next project', 1, 'M9 5l7 7-7 7'],
            ].map(([label, step, d]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => show(shown.current + step)}
                className="grid size-12 cursor-pointer place-items-center rounded-full border-2 border-current/35 outline-current transition-colors hover:border-current"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  <path d={d} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
