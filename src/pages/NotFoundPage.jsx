import Button from '../components/Button.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { usePageMeta } from '../hooks/useRouter.jsx'

export default function NotFoundPage() {
  usePageMeta('Page not found | 1000X', 'This page doesn’t exist or has moved.')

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
