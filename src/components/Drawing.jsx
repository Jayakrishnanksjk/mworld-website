import { useState } from 'react'
import { WhatsAppIcon } from './Icons.jsx'
import { getProjectBySlug } from '../data/projects.js'
import ecomWeb from '../assets/work/ecom-web.webp'
import labmProduct from '../assets/work/labm-product.webp'

// Drawn screens stay light on a coloured ground in both themes, like a photo of the real thing.
const card = 'rounded-[22px] bg-white text-[#081a3a] shadow-[0_22px_44px_rgba(8,26,58,.28)]'
const soft = 'text-[#4a5d7e]'
const PEOPLE = 20
const START = 17

/** A deal that visitors can join themselves until the group is full. */
function GroupDeal() {
  const [joined, setJoined] = useState(START)
  const full = joined === PEOPLE
  return (
    <div className={`${card} w-full max-w-[400px] p-6 sm:p-7`}>
      <p className="text-xl leading-snug font-bold">Matta rice, 10 kg</p>
      <p className="mt-2 flex items-baseline gap-3">
        <b className="font-display text-[60px] leading-none font-extrabold tracking-[-.03em]">₹439</b>
        <span className={`text-lg ${soft}`}>₹590 alone</span>
      </p>
      <div aria-hidden="true" className="mt-6 grid grid-cols-10 gap-2">
        {Array.from({ length: PEOPLE }, (_, i) => (
          <i key={i} className={`aspect-square rounded-full transition-colors duration-300 ${i < joined ? 'bg-[#1d66cf]' : 'bg-[#dbe6f7]'}`} />
        ))}
      </div>
      <p aria-live="polite" className="mt-4 text-lg font-bold">
        {full ? 'The group is full. The price is yours.' : `${joined} of ${PEOPLE} have joined`}
      </p>
      <button
        type="button"
        onClick={() => setJoined(full ? START : joined + 1)}
        className="mt-4 min-h-[54px] w-full rounded-full bg-[#1d66cf] px-6 text-lg font-bold text-white outline-[#1d66cf] transition-colors hover:bg-[#154fa6]"
      >
        {full ? 'Start again' : 'Join for ₹1'}
      </button>
    </div>
  )
}

function Shops() {
  return (
    <div className={`${card} w-full max-w-[420px] p-6 sm:p-7`}>
      <p className="text-xl font-bold">Shops near you</p>
      <ul className="mt-3">
        {[
          ['Vegetables and fruit', 'Open until 9 pm', '0.8 km', '#2f8f63'],
          ['Bakery', 'Open until 10 pm', '1.2 km', '#e58a1f'],
          ['Pharmacy', 'Open all night', '1.5 km', '#d43f5e'],
          ['Fish and meat', 'Opens at 6 am', '2.1 km', '#1d66cf'],
        ].map(([name, time, far, colour]) => (
          <li key={name} className="flex items-center gap-4 border-t border-[#081a3a]/12 py-3.5 first:border-0">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-9 shrink-0" fill={colour}><path d="M4 4h16l2 6a3 3 0 0 1-2 2.8V21h-7v-5H9v5H4v-8.2A3 3 0 0 1 2 10z" /></svg>
            <span className="flex-1 leading-tight"><b className="block text-[18px]">{name}</b><span className={`text-base ${soft}`}>{time}</span></span>
            <span className="font-bold whitespace-nowrap">{far}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Delivery() {
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
        <rect width="600" height="460" fill="#d3ead9" />
        <path d="M-20 300C120 260 180 420 330 400S520 330 640 380v100H-20z" fill="#a9d6ee" />
        <g fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round">
          <path d="M-20 100h640M-20 230h640M180-20v340M300-20v360M430-20v340M300 230 560-30" />
        </g>
        <path d="M180 230h120l130-130" fill="none" stroke="#1d66cf" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="180" cy="230" r="15" fill="#fff" stroke="#1d66cf" strokeWidth="8" />
        <circle cx="352" cy="178" r="24" fill="#1d66cf" stroke="#fff" strokeWidth="5" />
        <path d="m343 178 18-8-7 18-3-7z" fill="#fff" />
        <path d="M430 104s-24-24-24-42a24 24 0 0 1 48 0c0 18-24 42-24 42z" fill="#d43f5e" /><circle cx="430" cy="62" r="8" fill="#fff" />
      </svg>
      <div className={`${card} absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 px-6 py-5 sm:inset-x-8 sm:bottom-8`}>
        <p className="leading-tight"><span className={soft}>Arriving in</span><b className="block font-display text-[40px] leading-none font-extrabold tracking-[-.02em]">6 minutes</b></p>
        <p className="leading-tight"><span className={soft}>Cash to collect</span><b className="block text-2xl">₹1,240</b></p>
      </div>
    </div>
  )
}

function Bill() {
  const row = 'flex justify-between gap-6 py-1.5'
  return (
    <div className="relative w-full max-w-[400px] pb-12">
      <div className="bg-white px-7 pt-7 pb-10 text-[17px] text-[#081a3a] shadow-[0_22px_44px_rgba(8,26,58,.28)] [clip-path:polygon(0_0,100%_0,100%_calc(100%-12px),95%_100%,90%_calc(100%-12px),85%_100%,80%_calc(100%-12px),75%_100%,70%_calc(100%-12px),65%_100%,60%_calc(100%-12px),55%_100%,50%_calc(100%-12px),45%_100%,40%_calc(100%-12px),35%_100%,30%_calc(100%-12px),25%_100%,20%_calc(100%-12px),15%_100%,10%_calc(100%-12px),5%_100%,0_calc(100%-12px))]">
        <p className="text-xl font-bold">Tax invoice</p>
        <div className="mt-3 border-t border-dashed border-[#081a3a]/35 pt-3">
          <p className={row}><span>Rice, 10 kg</span><span>₹600</span></p>
          <p className={row}><span>Coconut oil, 2 L</span><span>₹400</span></p>
          <p className={`${row} ${soft}`}><span>GST, 5%</span><span>₹50</span></p>
        </div>
        <p className="mt-2 flex items-baseline justify-between border-t border-dashed border-[#081a3a]/35 pt-4"><b>Total</b><b className="font-display text-[42px] leading-none font-extrabold">₹1,050</b></p>
      </div>
      <p className="absolute right-0 bottom-0 flex max-w-[88%] items-center gap-3 rounded-[20px] rounded-br-md bg-[#d9fdd3] px-5 py-3.5 text-[17px] leading-snug font-semibold text-[#081a3a] shadow-[0_14px_30px_rgba(8,26,58,.25)]">
        <WhatsAppIcon className="size-7 shrink-0 text-[#1a9e4b]" />Thank you. Here is your bill.
      </p>
    </div>
  )
}

function StorePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] pr-6 pb-2 sm:pr-10">
      {/* Desktop online store window */}
      <div className="overflow-hidden rounded-[14px] border border-[#081a3a]/15 bg-[#e6ecf2] shadow-[0_22px_48px_rgba(8,26,58,.32)]">
        <div className="flex h-6 items-center gap-1.5 px-3">
          <i className="size-2 rounded-full bg-[#9fb0bf]" />
          <i className="size-2 rounded-full bg-[#9fb0bf]" />
          <i className="size-2 rounded-full bg-[#9fb0bf]" />
        </div>
        <img
          src={ecomWeb}
          alt="Online store desktop storefront"
          width="1280"
          height="700"
          loading="lazy"
          className="block aspect-[16/10] w-full object-cover object-left-top"
        />
      </div>

      {/* Overlapping mobile store product screen (from labm.in, logo-free) */}
      <img
        src={labmProduct}
        alt="Mobile online store product and cart screen"
        width="540"
        height="1120"
        loading="lazy"
        className="absolute right-0 -bottom-2 w-[31%] max-w-[148px] rounded-[18px] border-[4px] border-[#081a3a] bg-[#081a3a] shadow-[0_20px_40px_rgba(8,26,58,.48)]"
      />
    </div>
  )
}

const NAVY = '#081a3a'
const drawings = {
  ecommerce: { ground: '#c4dcff', art: StorePreview, label: 'Online store on desktop and mobile' },
  'group-shopping': { ground: '#ffc933', art: GroupDeal, label: 'Example of a group deal you can join' },
  'multi-shop': { ground: '#a9d6ee', art: Shops, label: 'Example of a list of shops near a customer' },
  'delivery-app': { ground: '#8fd0a6', art: Delivery, label: 'Example of a delivery on a map', fills: true },
  integrations: { ground: '#cfc6f5', art: Bill, label: 'Example of a bill sent on WhatsApp' },
}

/** The colour a solution sits on, and the text colour that reads well on it. */
export function groundOf(solution) {
  const project = solution.project && getProjectBySlug(solution.project)
  return project ? { ground: project.colour, ink: project.ink } : { ground: drawings[solution.illustration].ground, ink: NAVY }
}

/**
 * Shows what a solution looks like: a real project where there is one, a
 * drawing where there isn’t. It has no background, so put it on groundOf().
 */
export default function Drawing({ solution, className = '' }) {
  const project = solution.project && getProjectBySlug(solution.project)

  if (project?.web) {
    return (
      <figure className={`overflow-clip rounded-[18px] bg-[#dde3e8] shadow-[0_24px_60px_rgba(0,0,0,.45)] ${className}`}>
        <div className="flex h-8 items-center gap-1.5 px-4">{[0, 1, 2].map((i) => <i key={i} className="size-2.5 rounded-full bg-[#9fb0bf]" />)}</div>
        <img {...project.web} sizes="(min-width: 1024px) 580px, 92vw" width="1280" height="800" className="block h-auto w-full" />
      </figure>
    )
  }
  if (project) {
    return (
      <figure className={`flex items-start justify-center gap-[5%] ${className}`}>
        {project.phones.slice(1, 3).map((s, i) => (
          <img key={s.src} {...s} className={`h-auto w-[45%] max-w-[250px] rounded-[clamp(22px,2.2vw,32px)] border-[6px] border-[#081a3a] shadow-[0_24px_44px_rgba(0,0,0,.4)] ${i ? 'mt-[9%]' : ''}`} />
        ))}
      </figure>
    )
  }

  const { art: Art, label, fills } = drawings[solution.illustration]
  return (
    <figure aria-label={label} className={`relative grid place-items-center ${fills ? 'min-h-[440px] overflow-clip rounded-[28px]' : ''} ${className}`}><Art /></figure>
  )
}
