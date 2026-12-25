import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, MOTION, ScrollTrigger, useGSAP } from './motion.js'

/**
 * Turns the steps of a mouse wheel into one continuous glide, and keeps the
 * scroll animations on the same clock. Touch screens keep their own scrolling.
 */
export function useSmoothScroll() {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      const lenis = new Lenis({ lerp: 0.12 })
      const tick = (time) => lenis.raf(time * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      // Menu links glide to their section, using the same landing spots as the
      // CSS (scroll-padding on the page, scroll-margin on each section).
      const px = (el, prop) => parseFloat(getComputedStyle(el)[prop]) || 0
      const follow = (e) => {
        const link = e.target.closest('a[href^="#"]')
        if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
        const section = document.querySelector(link.hash)
        if (!section) return
        e.preventDefault()
        history.pushState(null, '', link.hash)
        const top = section.getBoundingClientRect().top + window.scrollY
        const y = top - px(section, 'scrollMarginTop') - px(document.documentElement, 'scrollPaddingTop')
        lenis.scrollTo(Math.max(0, y), { duration: 1.4 })
      }
      document.addEventListener('click', follow)

      return () => {
        document.removeEventListener('click', follow)
        gsap.ticker.remove(tick)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.destroy()
      }
    })
  })
}
