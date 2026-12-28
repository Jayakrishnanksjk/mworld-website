import { useEffect, useRef } from 'react'
import { FRAME, PARTS, STAGE } from './buildParts.js'

function Tin({ colours: [body, dark], className }) {
  return (
    <svg viewBox="0 0 90 120" className={className}>
      <rect x="8" y="24" width="74" height="92" rx="9" fill={body} />
      <path d="M62 24h11a9 9 0 0 1 9 9v74a9 9 0 0 1-9 9H62z" fill={dark} opacity=".45" />
      <rect x="4" y="8" width="82" height="21" rx="7" fill={dark} />
      <circle cx="45" cy="72" r="24" fill="#fff" />
      <path d="M33 82c-2-17 8-26 25-25 1 17-8 27-22 23l11-13" fill="none" stroke={dark} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const kinds = {
  brand: () => <b className="font-display text-[25px] leading-none tracking-[-0.03em] whitespace-nowrap">Tea shop</b>,
  links: () => (
    <div className="flex justify-end gap-6 text-[14px] leading-none font-semibold whitespace-nowrap">
      <span>Shop</span><span>Our farm</span><span>Contact</span>
    </div>
  ),
  banner: () => <div className="size-full rounded-[18px] bg-[#12573B]" />,
  headline: () => (
    <b className="block font-display text-[38px] leading-[1.04] tracking-[-0.035em] whitespace-nowrap text-white">
      Fresh from<br />the hills
    </b>
  ),
  button: () => <span className="block rounded-[11px] bg-[#FFD15C] px-5 py-3 text-[15px] leading-none font-bold whitespace-nowrap">Shop tea</span>,
  tin: () => <Tin colours={['#E8643C', '#A93E1D']} className="size-full" />,
  card: ({ name, price, tint, tin }) => (
    <div className="flex size-full flex-col rounded-2xl bg-white p-2 shadow-[0_10px_26px_rgba(9,24,60,.16)]">
      <div className="grid flex-1 place-items-center rounded-[11px]" style={{ backgroundColor: tint }}>
        <Tin colours={tin} className="h-[92px]" />
      </div>
      <div className="flex justify-between px-1.5 pt-2.5 pb-1 text-[15px] leading-none font-bold whitespace-nowrap">
        <span>{name}</span><span>{price}</span>
      </div>
    </div>
  ),
}

const layer = 'absolute [transform-style:preserve-3d] will-change-transform'

/** The drawn website/app stage. Without motion it simply shows the finished website. */
export default function BuildStage() {
  const box = useRef(null)
  const fit = useRef(null)

  useEffect(() => {
    const resize = () => {
      const { width, height } = box.current.getBoundingClientRect()
      const s = Math.min(width / STAGE.width, height / STAGE.height)
      fit.current.style.transform = `translate(-50%, -50%) scale(${s})`
    }
    const observer = new ResizeObserver(resize)
    observer.observe(box.current)
    resize()
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={box} aria-hidden="true" className="relative h-[46svh] w-full text-[#17231d] select-none lg:h-[min(74svh,640px)]">
      {/* Subtle ambient glow behind the 3D device */}
      <div className="pointer-events-none absolute inset-6 rounded-full bg-brand/15 blur-[80px]" />

      <div ref={fit} className="absolute top-1/2 left-1/2 [perspective:1500px]" style={STAGE}>
        <div data-rig className="absolute inset-0 [transform-style:preserve-3d]">
          <div data-part="frame" className="absolute overflow-clip bg-[#F4F6F5] shadow-[0_28px_60px_rgba(0,0,0,.38)] will-change-transform" style={FRAME.web}>
            <div data-chrome className="flex h-[34px] items-center gap-[7px] bg-[#DDE3E8] px-4">
              <i className="size-[10px] rounded-full bg-[#F87171]" />
              <i className="size-[10px] rounded-full bg-[#FBBF24]" />
              <i className="size-[10px] rounded-full bg-[#34D399]" />
              <span className="mx-auto flex h-[20px] w-[240px] items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#5A6C7D]">
                🔒 yourshop.in
              </span>
            </div>
          </div>

          {PARTS.map((p) => {
            const Kind = kinds[p.kind]
            const { x, y, ...size } = p.web
            return (
              <div key={p.name} data-part={p.name} className={`${layer} origin-top-left`} style={{ left: x, top: y, ...size }}>
                <Kind {...p.content} />
              </div>
            )
          })}

          <div data-tabs className={`${layer} invisible flex items-center justify-around rounded-b-[34px] bg-white px-5 opacity-0 shadow-[0_-8px_24px_rgba(9,24,60,.1)]`} style={{ left: 248, top: 492, width: 264, height: 56 }}>
            <TabIcon d="M3 11 12 3l9 8v9h-6v-6H9v6H3z" active />
            <TabIcon d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5" />
            <span className="relative">
              <TabIcon d="M5 8h14l1 12H4zM8 8a4 4 0 0 1 8 0" />
              <b data-badge className="absolute -top-2 -right-2.5 grid size-[17px] place-items-center rounded-full bg-[#E8643C] text-[11px] leading-none text-white">1</b>
            </span>
            <TabIcon d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21c0-9 16-9 16 0" />
          </div>
          <i data-tap className={`${layer} invisible size-[46px] rounded-full border-4 border-white bg-[#17231d]/45 opacity-0`} style={{ left: 422, top: 264 }} />
          <div data-order className={`${layer} invisible flex items-center gap-3 rounded-[18px] bg-white py-3.5 pr-5 pl-3.5 whitespace-nowrap opacity-0 shadow-[0_24px_50px_rgba(0,0,0,.4)]`} style={{ left: 404, top: 184 }}>
            <Tin colours={['#2F8F63', '#1B5F40']} className="h-11" />
            <span className="text-[14px] leading-snug">
              <b className="block text-[#081A3A]">Order paid via UPI ✓</b>
              <span className="block text-[12px] font-semibold text-[#2F8F63]">WhatsApp sent · Invoice synced</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function TabIcon({ d, active }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-[23px] ${active ? 'text-[#12573B]' : 'text-[#7C8B84]'}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}
