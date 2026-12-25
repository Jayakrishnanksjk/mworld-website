import { useRef } from 'react'
import { RightBody } from './Logo.jsx'
import { BODY_LEFT, HEADS } from '../data/logoPaths.js'
import { gsap, MOTION, useGSAP } from '../hooks/motion.js'

/**
 * The two logo figures. They assemble when first seen, their heads lean
 * towards the pointer, and each one hops when the pointer reaches it.
 */
export default function FigurePair({ className = '' }) {
  const svg = useRef(null)

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const one = (sel) => svg.current.querySelector(sel)
        const sides = ['left', 'right'].map((side) => ({
          figure: one(`[data-figure=${side}]`),
          body: one(`[data-body=${side}]`),
          drop: one(`[data-drop=${side}]`),
          head: one(`[data-head=${side}]`),
        }))

        const tl = gsap.timeline({ scrollTrigger: { trigger: svg.current, start: 'top 88%', once: true } })
        sides.forEach(({ body, drop }, i) => {
          tl.fromTo(body, { y: 34 }, { y: 0, duration: 1.1, ease: 'power4.out' }, i * 0.14)
          tl.fromTo(drop, { y: -30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'back.out(1.6)' }, 0.5 + i * 0.16)
        })

        const leans = sides.map(({ head }) => ({
          x: gsap.quickTo(head, 'x', { duration: 0.6 }),
          y: gsap.quickTo(head, 'y', { duration: 0.6 }),
        }))
        const lean = (e) => {
          const box = svg.current.getBoundingClientRect()
          if (box.bottom < 0 || box.top > window.innerHeight) return
          leans.forEach((to, i) => {
            const dx = e.clientX - (box.left + box.width * (i ? 0.7 : 0.3))
            const dy = e.clientY - (box.top + box.height * 0.2)
            const distance = Math.hypot(dx, dy) || 1
            const pull = Math.min(distance / 400, 1)
            to.x((dx / distance) * pull * 0.8)
            to.y((dy / distance) * pull * 0.6)
          })
        }
        window.addEventListener('pointermove', lean, { passive: true })

        const hops = sides.map(({ figure, drop }) => {
          const hop = contextSafe(() => {
            if (tl.progress() < 1 || gsap.isTweening(figure)) return
            gsap
              .timeline()
              .to(figure, { y: -2.2, duration: 0.22, ease: 'power2.out' })
              .to(drop, { y: -1.5, duration: 0.24, ease: 'power2.out' }, 0.04)
              .to(figure, { y: 0, duration: 0.3, ease: 'power2.in' }, 0.24)
              .to(drop, { y: 0, duration: 0.55, ease: 'bounce.out' }, 0.36)
          })
          figure.addEventListener('pointerenter', hop)
          return () => figure.removeEventListener('pointerenter', hop)
        })

        return () => {
          window.removeEventListener('pointermove', lean)
          hops.forEach((off) => off())
        }
      })
    },
    { scope: svg },
  )

  return (
    <svg ref={svg} viewBox="0 3 27.55 32" aria-hidden="true" className={`overflow-visible ${className}`}>
      <g data-figure="right">
        <g data-body="right"><RightBody /></g>
        <g data-drop="right"><circle data-head="right" {...HEADS.right} r={HEADS.r} className="fill-orange" /></g>
      </g>
      <g data-figure="left">
        <g data-body="left"><path d={BODY_LEFT} className="fill-cyan" /></g>
        <g data-drop="left"><circle data-head="left" {...HEADS.left} r={HEADS.r} className="fill-cyan" /></g>
      </g>
    </svg>
  )
}
