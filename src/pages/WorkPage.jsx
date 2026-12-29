import Work from '../components/Work.jsx'
import TemplatesShowcase from '../components/TemplatesShowcase.jsx'
import Reviews from '../components/Reviews.jsx'
import Quote from '../components/Quote.jsx'
import { usePageMeta } from '../hooks/useRouter.jsx'

export default function WorkPage() {
  usePageMeta(
    'Our Work, Case Studies & Modern Design Templates | 1000X',
    'Browse live websites, mobile apps, client case studies, and interactive modern design templates built by 1000X.',
  )

  return (
    <>
      <Work showAll />
      <TemplatesShowcase />
      <Reviews />
      <Quote />
    </>
  )
}
