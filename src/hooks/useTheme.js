import { useEffect, useState } from 'react'
import { MOTION } from './motion.js'

const STORAGE_KEY = 'theme'
const LIGHT = '(prefers-color-scheme: light)'
// Browser bar colours. Keep in step with --color-stage in index.css and the script in index.html.
const BAR = { light: '#2f80ed', dark: '#071226' }

function savedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

function paint(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme])
}

/** Follows the visitor's device until they press the button; then their choice is kept. */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  useEffect(() => {
    const device = window.matchMedia(LIGHT)
    const follow = () => {
      if (savedTheme()) return
      const next = device.matches ? 'light' : 'dark'
      paint(next)
      setTheme(next)
    }
    device.addEventListener('change', follow)
    return () => device.removeEventListener('change', follow)
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Private browsing can refuse storage; the switch still works for this visit.
    }
    if (document.startViewTransition && window.matchMedia(MOTION).matches) document.startViewTransition(() => paint(next))
    else paint(next)
  }

  return { theme, toggle }
}
