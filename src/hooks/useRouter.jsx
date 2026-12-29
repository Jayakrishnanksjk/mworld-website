import { trackPage } from '../lib/track.js'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const RouterContext = createContext({
  pathname: '/',
  search: '',
  navigate: () => {},
})

const getLocation = () => ({
  pathname: window.location.pathname.replace(/\/+$/, '') || '/',
  search: window.location.search || '',
})

export function RouterProvider({ children }) {
  const [loc, setLoc] = useState(getLocation)

  useEffect(() => {
    const onPopState = () => setLoc(getLocation())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.origin)
    const nextPath = url.pathname.replace(/\/+$/, '') || '/'
    const nextSearch = url.search || ''
    const nextHash = url.hash || ''

    if (nextPath === (window.location.pathname.replace(/\/+$/, '') || '/') && nextSearch === window.location.search) {
      if (nextHash) {
        document.getElementById(nextHash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    window.history.pushState({}, '', `${nextPath}${nextSearch}${nextHash}`)
    setLoc({ pathname: nextPath, search: nextSearch })
    if (nextHash) {
      requestAnimationFrame(() => {
        document.getElementById(nextHash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [])

  return (
    <RouterContext.Provider value={{ ...loc, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export function useRouter() {
  return useContext(RouterContext)
}

/** Updates page title and meta description per route for clean SEO. */
export function usePageMeta(title, description) {
  useEffect(() => {
    if (title) document.title = title
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
    if (title) trackPage(title)
  }, [title, description])
}

export function Link({ href, onClick, ...props }) {
  const { navigate } = useRouter()

  const handleClick = (e) => {
    onClick?.(e)
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      !href?.startsWith('/')
    ) {
      return
    }
    e.preventDefault()
    navigate(href)
  }

  return <a href={href} onClick={handleClick} {...props} />
}
