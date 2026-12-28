import { useEffect, useRef, useState } from 'react'
import Devices, { SCREEN_TIME } from './Devices.jsx'
import Words from './Words.jsx'
import { Icon } from './Icons.jsx'
import { projects } from '../data/projects.js'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../hooks/motion.js'
import { Link } from '../hooks/useRouter.jsx'

// Seconds per project until the visitor takes over: long enough to see every phone screen.
const showFor = ({ phones }) => Math.max(6, phones.length * (SCREEN_TIME / 1000) + 1)
const wrapIndex = gsap.utils.wrap(0, projects.length)
const pad2 = (n) => String(n).padStart(2, '0')

/**
 * Full-screen interactive portfolio carousel with colour-flood transitions,
 * 3D device showcase, live counter, play/pause control, and visual thumbnail dock.
 */
export default function Work() {
  const root = useRef(null)
  const flood = useRef(null)
  const dockRef = useRef(null)
  const change = useRef(null)
  const timer = useRef(null)
  const shown = useRef(0)
  const swipe = useRef(null)
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [held, setHeld] = useState(false)
  const [autoPlay, setAutoPlay] = useState(true)

  // Keep the active thumbnail gently centered in the scrollable dock on smaller screens.
  useEffect(() => {
    const dock = dockRef.current
    if (!dock) return
    const tab = dock.querySelectorAll('[role=tab]')[active]
    if (!tab) return
    const left = tab.offsetLeft - dock.clientWidth / 2 + tab.clientWidth / 2
    dock.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [active])

  const { contextSafe } = useGSAP(
    () => {
      const all = (sel) => gsap.utils.toArray(sel, root.current)
      all('[data-panel]').forEach((p, i) => gsap.set(p, { autoAlpha: i === shown.current ? 1 : 0 }))
      gsap.set(root.current, { backgroundColor: projects[shown.current].colour })

      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.fromTo(
          '[data-field]',
          { clipPath: 'ellipse(120% 25% at 50% 100%)' },
          { clipPath: 'ellipse(120% 114% at 50% 100%)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 25%', scrub: 0.2 } },
        )
        gsap.fromTo(
          '[data-tilt]',
          { y: 120, rotationX: 20 },
          { y: 0, rotationX: 0, ease: 'power1.out', scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top 10%', scrub: 0.2 } },
        )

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
    return root.current?.querySelectorAll('[data-bar]')[i]
  }

  function countdown(paused = false) {
    timer.current?.kill()
    const targetBar = bar(shown.current)
    if (!targetBar) return
    timer.current = gsap.fromTo(
      targetBar,
      { scaleX: 0 },
      { scaleX: 1, duration: showFor(projects[shown.current]), ease: 'none', paused, onComplete: () => show(shown.current + 1, true) },
    )
  }

  const stopTimer = () => {
    timer.current?.kill()
    timer.current = null
    if (root.current) gsap.set(root.current.querySelectorAll('[data-bar]'), { scaleX: 0 })
  }

  const takeOver = (index = shown.current) => {
    stopTimer()
    setAutoPlay(false)
    const b = bar(index)
    if (b) gsap.set(b, { scaleX: 1 })
  }

  const toggleAutoPlay = () => {
    if (autoPlay) {
      takeOver(shown.current)
    } else {
      setAutoPlay(true)
      countdown(false)
    }
  }

  const show = contextSafe((to, auto = false) => {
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

    const box = flood.current.getBoundingClientRect()
    const dotEl = root.current.querySelectorAll('[data-dot]')[next]
    const dot = dotEl ? dotEl.getBoundingClientRect() : { left: box.left + box.width / 2, top: box.bottom - 40, width: 20, height: 20 }
    const x = dot.left + dot.width / 2 - box.left
    const y = dot.top + dot.height / 2 - box.top
    const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y)) + 20
    const way = next === wrapIndex(prev + 1) ? 1 : -1
    const part = (panel, sel) => panel.querySelectorAll(sel)

    if (auto) {
      const prevBar = bar(prev)
      if (prevBar) gsap.set(prevBar, { scaleX: 0 })
    }

    change.current = gsap
      .timeline({
        onComplete: () => {
          if (auto) countdown(!ScrollTrigger.isInViewport(root.current, 0.3))
        },
      })
      .set(flood.current, { backgroundColor: colour, autoAlpha: 1 }, 0)
      .fromTo(flood.current, { clipPath: `circle(${dot.width / 2}px at ${x}px ${y}px)` }, { clipPath: `circle(${reach}px at ${x}px ${y}px)`, duration: 0.9, ease: 'power2.inOut' }, 0)
      .to(part(out, '[data-device=web]'), { xPercent: -18 * way, rotationY: 32 * way, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, 0)
      .to(part(out, '[data-device=phone]'), { yPercent: 38, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, 0.05)
      .to(part(out, '[data-copy]'), { autoAlpha: 0, y: -14, duration: 0.28, ease: 'power2.in' }, 0)
      .to(part(out, '[data-word]'), { yPercent: -115, duration: 0.38, ease: 'power2.in' }, 0)
      .set(out, { autoAlpha: 0 }, 0.44)
      .set(into, { autoAlpha: 1 }, 0.44)
      .fromTo(part(into, '[data-word]'), { yPercent: 115 }, { yPercent: 0, duration: 0.78, ease: 'power4.out' }, 0.48)
      .fromTo(part(into, '[data-copy]'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.06 }, 0.58)
      .fromTo(part(into, '[data-device=web]'), { xPercent: 24 * way, rotationY: -34 * way, autoAlpha: 0 }, { xPercent: 0, rotationY: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' }, 0.45)
      .fromTo(part(into, '[data-device=phone]'), { yPercent: 50, rotationZ: 8 * way, autoAlpha: 0 }, { yPercent: 0, rotationZ: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' }, 0.58)
      .set(root.current, { backgroundColor: colour }, 0.92)
      .set('[data-field]', { backgroundColor: colour }, 0.92)
      .set(flood.current, { autoAlpha: 0 }, 0.94)
  })

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = wrapIndex(shown.current + step)
    show(next)
    e.currentTarget.querySelectorAll('[role=tab]')[next]?.focus()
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
      className="relative z-1 mt-[clamp(48px,6vw,96px)] scroll-mt-[-12px] overflow-clip transition-colors duration-300 delay-150"
      onPointerEnter={hold(true)}
      onPointerLeave={hold(false)}
      onFocus={hold(true)}
      onBlur={hold(false)}
    >
      <div className="absolute inset-0 bg-stage" />
      <div data-field style={{ backgroundColor: projects[0].colour }} className="absolute inset-0" />
      <div ref={flood} className="invisible absolute inset-0" />

      <div className="wrap relative flex min-h-[calc(100svh-68px)] flex-col gap-6 pt-8 pb-7 md:min-h-[calc(100svh-76px)] lg:pt-10 lg:pb-9">
        {/* Upgraded carousel top bar with live counter, play/pause, arrows & all-work CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-current/15 pb-4">
          <div className="flex items-center gap-3.5">
            <h2 className="text-[clamp(18px,1.5vw,22px)] tracking-wider uppercase">Our work</h2>
            <span className="rounded-full border border-current/25 bg-current/10 px-3 py-0.5 font-display text-base font-extrabold tabular-nums">
              {pad2(active + 1)} / {pad2(projects.length)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAutoPlay}
              aria-label={autoPlay ? 'Pause autoplay' : 'Play autoplay'}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-current/30 bg-current/8 px-3.5 text-xs font-extrabold tracking-wide uppercase transition hover:border-current hover:bg-current/15"
            >
              <span className={`size-2 rounded-full ${autoPlay && !held ? 'bg-current animate-pulse' : 'bg-current/45'}`} />
              {autoPlay ? 'Auto' : 'Paused'}
            </button>

            {[
              ['Previous project', -1, 'M15 5l-7 7 7 7'],
              ['Next project', 1, 'M9 5l7 7-7 7'],
            ].map(([label, step, d]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => show(shown.current + step)}
                className="grid size-10 cursor-pointer place-items-center rounded-full border-2 border-current/35 outline-current transition hover:border-current hover:bg-current/12"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
                  <path d={d} />
                </svg>
              </button>
            ))}

            <Link
              href="/work"
              className="ml-1 hidden items-center gap-1.5 rounded-full border border-current/30 px-4 py-2 text-sm font-bold transition hover:border-current hover:bg-current/12 sm:inline-flex"
            >
              All projects
              <Icon name="arrowRight" className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Main 3D stage */}
        <div
          className="grid flex-1 touch-pan-y py-2"
          onTouchStart={(e) => (swipe.current = e.touches[0])}
          onTouchEnd={(e) => {
            const start = swipe.current
            const end = e.changedTouches[0]
            if (!start || !end) return
            const dx = end.clientX - start.clientX
            if (Math.abs(dx) > 45 && Math.abs(dx) > 1.4 * Math.abs(end.clientY - start.clientY)) show(shown.current + (dx < 0 ? 1 : -1))
          }}
        >
          {projects.map((p, i) => (
            <article
              key={p.name}
              id={`work-${i}`}
              data-panel
              role="tabpanel"
              aria-labelledby={`work-tab-${i}`}
              className="flex flex-col justify-center gap-7 [grid-area:1/1] lg:grid lg:grid-cols-[minmax(0,.68fr)_minmax(0,1.32fr)] lg:items-center lg:gap-[clamp(32px,4vw,68px)]"
            >
              <div className="order-2 lg:order-1">
                <span data-copy className="inline-flex items-center gap-2 rounded-full border border-current/25 bg-current/10 px-3.5 py-1 text-xs font-extrabold tracking-wide uppercase">
                  {p.made} · {p.industry}
                </span>

                <h3 className={`mt-4 ${p.name.length > 9 ? 'text-[clamp(44px,5.6vw,88px)]' : 'text-[clamp(52px,6.8vw,106px)]'}`}>
                  <Words>{p.name}</Words>
                </h3>

                <p data-copy className="mt-3 max-w-[36ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed opacity-92 lg:mt-5">
                  {p.text}
                </p>

                {/* Feature chips */}
                {p.features?.length > 0 && (
                  <ul data-copy className="mt-4 flex flex-wrap gap-2">
                    {p.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="rounded-full border border-current/22 bg-current/8 px-3 py-1 text-xs font-bold">
                        ✓ {feat}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Contextual CTAs */}
                <div data-copy className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/work/${p.slug}`}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-current bg-current/14 px-5 text-base font-bold outline-current transition hover:bg-current/24"
                  >
                    View case study
                    <Icon name="arrowRight" className="size-4" />
                  </Link>
                  <Link
                    href={`/quote?topic=${encodeURIComponent(p.made)}`}
                    className="inline-flex min-h-12 items-center rounded-full border-2 border-current/45 px-5 text-base font-bold outline-current transition hover:border-current"
                  >
                    Build like this
                  </Link>
                  {p.link && (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noopener"
                      className="ml-1 inline-flex min-h-11 items-center border-b-2 text-base font-bold outline-current opacity-90 hover:opacity-100"
                    >
                      {p.link.label} ↗
                    </a>
                  )}
                </div>
              </div>

              <div className="order-1 [perspective:1500px] lg:order-2">
                <div data-tilt className="[transform-style:preserve-3d]">
                  <Devices project={p} playing={active === i && inView && !held} active={active === i} onTake={takeOver} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Upgraded visual thumbnail carousel dock */}
        <div
          ref={dockRef}
          role="tablist"
          aria-label="Choose a project"
          onKeyDown={onKeyDown}
          className="-mx-2 flex gap-2.5 overflow-x-auto px-2 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((p, i) => {
            const on = active === i
            const thumb = p.web?.src ?? p.phones[1]?.src ?? p.phones[0]?.src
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
                className={`group relative flex shrink-0 items-center gap-2.5 overflow-hidden rounded-2xl border px-2.5 py-2 pr-3.5 text-left outline-current transition duration-300 ${
                  on
                    ? 'border-current bg-current/16 shadow-[0_10px_28px_rgba(0,0,0,.18)]'
                    : 'border-current/20 bg-current/6 opacity-75 hover:border-current/55 hover:opacity-100'
                }`}
              >
                <span
                  data-dot
                  style={{ backgroundColor: p.colour }}
                  className="size-9 shrink-0 overflow-hidden rounded-xl border border-current/25"
                >
                  <img src={thumb} alt="" loading="lazy" className="size-full object-cover object-top" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-extrabold whitespace-nowrap">{p.tab ?? p.name}</span>
                  <span className="block text-[11px] font-semibold opacity-75 whitespace-nowrap">
                    {p.made.includes('app') ? 'App' : 'Web'}
                  </span>
                </span>
                <span className={`absolute inset-x-0 bottom-0 h-[3px] overflow-clip ${on ? 'bg-current/20' : ''}`}>
                  <i data-bar className="block size-full origin-left scale-x-0 bg-current" />
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
