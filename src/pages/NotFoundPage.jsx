import { useEffect } from 'react'
import Button from '../components/Button.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { usePageMeta } from '../hooks/useRouter.jsx'

export default function NotFoundPage() {
  usePageMeta('Page not found | 1000X', 'This page doesn’t exist or has moved.')

  // The server answers a wrong address with the home page's HTML, so tell search engines to skip it.
  useEffect(() => {
    const tag = document.createElement('meta')
    tag.name = 'robots'
    tag.content = 'noindex'
    const canonical = document.querySelector('link[rel="canonical"]')
    canonical?.remove()
    document.head.append(tag)
    return () => {
      tag.remove()
      if (canonical) document.head.append(canonical)
    }
  }, [])

  return (
    <>
      <PageTitle title="We can’t find that page">The link may be old or mistyped. Try one of these instead.</PageTitle>
      <p className="wrap flex flex-wrap gap-3">
        <Button href="/" variant="primary">Go to the home page</Button>
        <Button href="/work">See our work</Button>
      </p>
    </>
  )
}
