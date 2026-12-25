import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)
gsap.defaults({ duration: 0.8, ease: 'power3.out' })

// Every animation sits behind one of these, so visitors who ask their device
// for less motion get the finished page straight away.
export const MOTION = '(prefers-reduced-motion: no-preference)'
export const WIDE = '(min-width: 1024px)'

export { gsap, ScrollTrigger, useGSAP }
