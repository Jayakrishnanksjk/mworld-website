import { gsap } from '../hooks/motion.js'
import { FRAME, PARTS } from './buildParts.js'

// Golden-angle spread: parts float evenly around the stage without clumping.
const GOLDEN = Math.PI * (3 - Math.sqrt(5))

const LENGTH = 7.8
const APP = 3.7 // the website starts turning into an app
const TAP = 5.7 // a customer taps a product

const FRAME_WEB = { x: FRAME.web.left, y: FRAME.web.top, ...FRAME.web }
const FRAME_APP = { x: FRAME.app.left, y: FRAME.app.top, ...FRAME.app }

/** How far to move and stretch box `a` so that it covers box `b`. */
const cover = (a, b) => ({ x: b.x - a.x, y: b.y - a.y, scaleX: b.width / a.width, scaleY: b.height / a.height })

/**
 * One scroll-driven timeline. Times are relative; total length is LENGTH.
 *
 * Only transforms and opacity change, never width, height or corners: those
 * would make the browser redraw the boxes on every frame and scrolling stutter.
 *
 * Always use fromTo, never from: React can set this up more than once (in
 * development, or when the window crosses a breakpoint), and `from` would
 * then take a half-finished position as the place to land.
 */
export function buildTimeline({ wide, scrollTrigger }) {
  const part = (name) => `[data-part="${name}"]`
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger })

  // 1. Loose parts float in space, then lock together as a website.
  tl.fromTo('[data-rig]', { rotationY: 24, rotationX: 14 }, { rotationY: -13, rotationX: 7, duration: 3, ease: 'sine.inOut' }, 0)
  tl.to('[data-rig]', { rotationY: 13, rotationX: 5, duration: 2.6, ease: 'sine.inOut' }, 3)
  tl.to('[data-rig]', { rotationY: -4, rotationX: 3, duration: LENGTH - 5.6, ease: 'sine.in' }, 5.6)
  tl.fromTo('[data-progress=website]', { scaleX: 0 }, { scaleX: 1, duration: APP + 0.6, ease: 'none' }, 0)
  tl.fromTo('[data-progress=app]', { scaleX: 0 }, { scaleX: 1, duration: LENGTH - APP - 0.6, ease: 'none' }, APP + 0.6)
  tl.fromTo(part('frame'), { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.7)
  tl.fromTo(part('frame'), { z: -420 }, { z: 0, duration: 2.7 }, 0.5) // stays behind the parts until they are flat
  PARTS.forEach((p, i) => {
    const a = (i + 1) * GOLDEN
    const reach = wide ? 1 : 0.72
    const turn = p.kind === 'banner' ? 0.2 : 1 // a wide part turned far would slice through the others
    tl.fromTo(
      part(p.name),
      {
        x: Math.cos(a) * 270 * reach + (380 - p.web.x) * 0.35,
        y: Math.sin(a) * 210 * reach + (260 - p.web.y) * 0.3,
      },
      { x: 0, y: 0, duration: 2.5, ease: 'power3.inOut' },
      0.2 + i * 0.08,
    )
    tl.fromTo(
      part(p.name),
      { rotationX: Math.sin(a) * 52 * turn, rotationY: Math.cos(a) * 56 * turn, rotationZ: Math.sin(a * 2) * 16 },
      { rotationX: 0, rotationY: 0, rotationZ: 0, duration: 2 },
      0.2 + i * 0.08,
    )
    tl.fromTo(part(p.name), { z: p.kind === 'banner' ? 40 : 330 - i * 20 }, { z: p.lift, duration: 2.6 }, 0.9)
  })
  tl.fromTo([part('brand'), part('links')], { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.5)
  tl.fromTo('[data-service=website] [data-word]', { yPercent: 115 }, { yPercent: 0, duration: 1, ease: 'power3.out' }, 0.4)
  tl.fromTo('[data-service=website] p', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.8)

  // 2. The same parts travel to their places in an app.
  tl.fromTo('[data-rig]', { scale: 1 }, { scale: wide ? 1.04 : 1.55, duration: 1.9 }, APP)
  // The page and its banner each have an app-shaped twin. Both cover the same
  // space all the way, and the twin takes over in the middle of the move.
  const become = (from, to, a, b, duration, at) => {
    tl.to(part(from), { ...cover(a, b), duration }, at)
    tl.fromTo(part(to), cover(b, a), { x: 0, y: 0, scaleX: 1, scaleY: 1, duration }, at)
    tl.fromTo(part(to), { autoAlpha: 0 }, { autoAlpha: 1, duration: duration * 0.25, ease: 'none' }, at + duration * 0.35)
    tl.to(part(from), { opacity: 0, duration: duration * 0.15, ease: 'none' }, at + duration * 0.6)
  }
  become('frame', 'frame-app', FRAME_WEB, FRAME_APP, 1.9, APP)
  tl.to('[data-chrome]', { autoAlpha: 0, duration: 0.5 }, APP)
  PARTS.forEach((p, i) => {
    const at = APP + i * 0.05
    if (p.kind === 'banner') return become('banner', 'banner-app', p.web, p.app, 1.8, at)
    const { x, y, ...rest } = p.app
    tl.to(part(p.name), { x: x - p.web.x, y: y - p.web.y, ...rest, duration: 1.8 }, at)
  })
  tl.fromTo('[data-tabs]', { y: 60, z: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' }, APP + 1.5)

  tl.to('[data-service=website] [data-word]', { yPercent: -115, duration: 0.7, ease: 'power2.in' }, APP)
  tl.to('[data-service=website] p', { autoAlpha: 0, y: -12, duration: 0.5 }, APP)
  tl.fromTo('[data-service=app] [data-word]', { yPercent: 115 }, { yPercent: 0, stagger: 0.12, duration: 1, ease: 'power3.out' }, APP + 0.75)
  tl.fromTo('[data-service=app] p', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 }, APP + 1.1)

  // 3. A customer taps, and the order lands.
  tl.fromTo('[data-tap]', { autoAlpha: 0, scale: 1.7 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power2.out' }, TAP)
  tl.to(part('card-1'), { scale: 0.67, duration: 0.2 }, TAP + 0.45)
  tl.to(part('card-1'), { scale: 0.717, duration: 0.3 }, TAP + 0.65)
  tl.to('[data-tap]', { autoAlpha: 0, scale: 1.9, duration: 0.5, ease: 'power2.out' }, TAP + 0.6)
  tl.fromTo('[data-badge]', { scale: 0 }, { scale: 1, duration: 0.4, ease: 'back.out(2)' }, TAP + 0.75)
  tl.fromTo('[data-order]', { autoAlpha: 0, x: 60, z: 160, rotationY: -40 }, { autoAlpha: 1, x: 0, z: 90, rotationY: 0, duration: 1.1, ease: 'power2.out' }, TAP + 1)
  tl.to({}, { duration: 0.01 }, LENGTH - 0.01)
  return tl
}
