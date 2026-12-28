import { offer, price } from '../data/offer.js'
import { Link } from '../hooks/useRouter.jsx'

/** A thin bar above the header while an offer runs. It scrolls away with the page. */
export default function OfferBar() {
  if (!offer) return null
  return (
    <Link href="/pricing" className="group block bg-foot py-2.5 text-center text-[16px] leading-snug font-semibold text-white outline-offset-[-4px]">
      <span className="wrap block">
        {offer.name}: a business website from {price}, until {offer.lastDay}.{' '}
        <span className="whitespace-nowrap underline decoration-white/50 underline-offset-4 group-hover:decoration-white">See what you get</span>
      </span>
    </Link>
  )
}
