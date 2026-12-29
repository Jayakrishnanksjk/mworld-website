import Work from '../components/Work.jsx'
import { LiveBuild } from '../components/TemplatesShowcase.jsx'
import Reviews from '../components/Reviews.jsx'
import Quote from '../components/Quote.jsx'
import { usePageMeta } from '../hooks/useRouter.jsx'

export default function WorkPage() {
  usePageMeta('Our work | 1000X', 'Apps and websites we have built, and design concepts for hotels, shops, jewellers and restaurants.')

  return (
    <>
      <Work />
      <LiveBuild />
      <Reviews />
      <Quote title="Want yours here?" />
    </>
  )
}
