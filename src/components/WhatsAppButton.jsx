import { useRouter } from '../hooks/useRouter.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { site, whatsappLink } from '../data/site.js'

/** Stays in the corner of every page. On phones only the icon shows. */
export default function WhatsAppButton() {
  const { pathname } = useRouter()
  // The booking page has its own WhatsApp button in the same corner.
  if (pathname === '/book') return null

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener"
      aria-label={`Chat with 1000X on WhatsApp at ${site.whatsappShown}`}
      className="fixed right-[clamp(16px,3vw,28px)] bottom-[clamp(16px,3vw,26px)] z-30 inline-flex items-center gap-2.5 rounded-lg bg-[#0f7f43] p-3.5 text-[17px] leading-none font-bold text-white shadow-[0_6px_20px_rgba(4,12,30,.3)] transition-colors hover:bg-[#0b6636] sm:px-4.5"
    >
      <WhatsAppIcon className="size-7 sm:size-6" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
