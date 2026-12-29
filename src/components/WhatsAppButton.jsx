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
      className="fixed right-[clamp(16px,3vw,28px)] bottom-[clamp(16px,3vw,26px)] z-30 inline-flex items-center gap-2.5 rounded-full bg-linear-135 from-[#25d366] from-0% to-[#0f7f43] to-75% p-1.5 text-base font-bold text-white shadow-[0_14px_30px_-10px_rgba(6,60,32,.7),0_3px_10px_rgba(0,0,0,.25)] transition-transform duration-200 ease-soft hover:-translate-y-0.5 sm:pr-5"
    >
      <span className="grid size-11 place-items-center rounded-full bg-white/20 sm:size-9"><WhatsAppIcon className="size-6 sm:size-5" /></span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
