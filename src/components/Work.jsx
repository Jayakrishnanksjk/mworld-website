import { useRef, useState } from 'react'
import Devices, { SCREEN_TIME } from './Devices.jsx'
import Words from './Words.jsx'
import { projects } from '../data/projects.js'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../hooks/motion.js'

// Seconds per project until the visitor takes over: long enough to see every phone screen.
const showFor = ({ phones }) => Math.max(6, phones.length * (SCREEN_TIME / 1000) + 1)
const wrapIndex = gsap.utils.wrap(0, projects.length)

/**
 * One full-screen showcase. Each project has a dot, like a head in the logo;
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

  const { contextSafe } = useGSAP(
    () => {
      const all = (sel) => gsap.utils.toArray(sel, root.current)
      all('[data-panel]').forEach((p, i) => gsap.set(p, { autoAlpha: i === shown.current ? 1 : 0 }))
      gsap.set(root.current, { backgroundColor: projects[shown.current].colour })

      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        // Arriving: the first colour opens out from a dot at the top.
        gsap.fromTo(
          '[data-field]',
          { clipPath: 'circle(9% at 50% 12%)' },
          { clipPath: 'circle(125% at 50% 12%)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 25%', scrub: 0.2 } },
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

  const show = contextSafe((to, auto = false) => {
    const next = wrapIndex(to)
    const prev = shown.current
    if (!auto) takeOver(next)
    if (next === prev) return
    change.current?.progress(1)
    shown.current = next
    setActive(next)

    // Keep the chosen button in view when the row is wider than the screen.
    const row = root.current.querySelector('[role=tablist]')
    const tab = row.children[next]
    row.scrollLeft = tab.offsetLeft - row.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2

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
          if (auto) countdown(!ScrollTrigger.isInViewport(root.current, 0.3))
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
  })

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
      className="relative z-1 mt-[clamp(40px,6vw,90px)] scroll-mt-[-12px] overflow-clip transition-colors duration-300 delay-200"
      onPointerEnter={hold(true)}
      onPointerLeave={hold(false)}
      onFocus={hold(true)}
      onBlur={hold(false)}
    >
      <div className="absolute inset-0 bg-ink" />
      <div data-field style={{ backgroundColor: projects[0].colour }} className="absolute inset-0" />
      <div ref={flood} className="invisible absolute inset-0" />

      <div className="wrap relative flex min-h-[calc(100svh-68px)] flex-col gap-6 pt-9 pb-7 md:min-h-[calc(100svh-76px)] lg:pb-9">
        <h2 className="text-[clamp(20px,1.7vw,26px)] tracking-[-0.02em]">Our work</h2>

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
                <h3 className={p.name.length > 9 ? 'text-[clamp(42px,5vw,76px)]' : 'text-[clamp(44px,6vw,92px)]'}><Words>{p.name}</Words></h3>
                <p data-copy className="mt-3 max-w-[34ch] text-[clamp(17px,1.4vw,20px)] leading-normal lg:mt-6">{p.text}</p>
                <p data-copy className="mt-2.5 text-base opacity-80 lg:mt-4">{p.made}</p>
                {p.link && (
                  <a data-copy href={p.link.href} target="_blank" rel="noopener" className="mt-3 inline-flex min-h-11 items-center border-b-2 font-bold outline-current lg:mt-6">
                    {p.link.label}
                  </a>
                )}
              </div>
              <div className="order-1 [perspective:1500px] lg:order-2">
                <div data-tilt className="[transform-style:preserve-3d]">
                  <Devices project={p} playing={active === i && inView && !held} active={active === i} onTake={takeOver} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div role="tablist" aria-label="Choose a project" onKeyDown={onKeyDown} style={{ gridTemplateColumns: `repeat(${projects.length}, minmax(max-content, 1fr))` }} className="-mx-1 grid gap-x-[clamp(14px,1.5vw,22px)] overflow-x-auto overscroll-x-contain px-1 pt-1 pb-1.5 [scrollbar-width:none]">
          {projects.map((p, i) => (
            <button
              key={p.name}
              id={`work-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-controls={`work-${i}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => show(i)}
              className="group flex min-h-[60px] flex-col items-start justify-end gap-2 text-left font-bold outline-current"
            >
              <span className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
                <span
                  data-dot
                  style={{ backgroundColor: p.colour }}
                  className={`size-5 rounded-full border-2 border-current transition-transform duration-300 ease-soft sm:size-6 ${active === i ? '' : 'group-hover:scale-130'}`}
                />
                <span className={`whitespace-nowrap text-[13px] transition-opacity min-[400px]:text-[14px] sm:text-[clamp(14px,1.1vw,17px)] ${active === i ? '' : 'opacity-75 group-hover:opacity-100'}`}>{p.tab ?? p.name}</span>
              </span>
              <span className={`block h-[3px] w-full overflow-clip rounded-full ${active === i ? 'bg-current/30' : 'bg-current/15'}`}>
                <i data-bar className="block size-full origin-left scale-x-0 rounded-full bg-current" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
