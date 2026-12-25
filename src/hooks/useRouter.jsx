import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const RouterContext = createContext({
  pathname: '/',
  navigate: () => {},
})

export function RouterProvider({ children }) {
  const [pathname, setPathname] = useState(() => window.location.pathname || '/')

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname || '/')
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to) => {
    if (to === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.history.pushState({}, '', to)
    setPathname(to)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export function useRouter() {
  return useContext(RouterContext)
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
