import Work from '../components/Work.jsx'
import Reviews from '../components/Reviews.jsx'
import Quote from '../components/Quote.jsx'
import { usePageMeta } from '../hooks/useRouter.jsx'

export default function WorkPage() {
  usePageMeta(
    'Our Work & Client References | 1000X',
    'Browse websites, mobile apps, e-commerce platforms, and interactive design concepts crafted by 1000X for clients across Kerala and India.',
  )

  return (
    <>
      <Work showAll />
      <Reviews />
      <Quote />
    </>
  )
}
