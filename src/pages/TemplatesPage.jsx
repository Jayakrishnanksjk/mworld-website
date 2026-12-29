import TemplatesShowcase from '../components/TemplatesShowcase.jsx'
import { usePageMeta } from '../hooks/useRouter.jsx'

/** The template gallery. Only the live build section and the booking page link here. */
export default function TemplatesPage() {
  usePageMeta('Website templates | 1000X', 'Ready website designs you can try, then finish live with our developer.')
  return <TemplatesShowcase />
}
