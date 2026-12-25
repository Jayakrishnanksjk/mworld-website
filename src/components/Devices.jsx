import { useEffect, useState } from 'react'

export const SCREEN_TIME = 2200 // milliseconds per phone screen

const glass = 'block w-full overflow-clip'

/** The phone's screens. With more than one, they play through once; a tap shows the next. */
function PhoneScreens({ name, screens, playing, active, onTake }) {
  const [index, setIndex] = useState(0)
  const last = index === screens.length - 1

  useEffect(() => {
    if (active) setIndex(0)
  }, [active])

  useEffect(() => {
    if (!playing || last) return
    const next = setTimeout(() => setIndex(index + 1), SCREEN_TIME)
    return () => clearTimeout(next)
  }, [playing, last, index])

  const strip = (
    <span className="flex transition-transform duration-700 ease-soft" style={{ transform: `translateX(${-100 * index}%)` }}>
      {screens.map((s, i) => (
        <img key={s.src} {...s} aria-hidden={i !== index} loading="lazy" className="aspect-[540/1133] w-full flex-none object-cover object-top" />
      ))}
    </span>
  )

  if (screens.length === 1) return <span className={glass}>{strip}</span>
  return (
    <button type="button" aria-label={`Show the next ${name} app screen`} onClick={() => {
        onTake()
        setIndex((index + 1) % screens.length)
      }} className={glass}>
      {strip}
    </button>
  )
}

const phone =
  'absolute overflow-clip border-[clamp(3px,.45vw,7px)] border-[#050B1C] bg-[#050B1C] rounded-[clamp(14px,2.2vw,34px)] shadow-[0_24px_44px_rgba(5,11,28,.45)] will-change-transform'
const stage =
  'relative mx-auto aspect-[1.44] w-[min(100%,calc(44svh*1.44))] [transform-style:preserve-3d] lg:w-[min(100%,calc(62svh*1.44))]'

/**
 * A project's screens: its website in a browser window with the phone in
 * front, or three phones when the project is only an app.
 */
export default function Devices({ project: { name, web, phones, sides }, playing, active, onTake }) {
  const screens = <PhoneScreens name={name} screens={phones} playing={playing} active={active} onTake={onTake} />

  if (!web) {
    return (
      <div className={stage}>
        <div data-device="web" className="absolute inset-0 will-change-transform">
          {sides.map((s, i) => (
            <div key={s.src} className={`${phone} top-[11%] w-[27%] ${i ? 'right-[8%]' : 'left-[8%]'}`}>
              <img {...s} loading="lazy" className="block aspect-[540/1133] w-full object-cover object-top" />
            </div>
          ))}
        </div>
        <div data-device="phone" className={`${phone} top-0 left-[34%] w-[32%]`}>{screens}</div>
      </div>
    )
  }

  return (
    <div className={stage}>
      <div data-device="web" className="absolute top-0 right-0 w-[87%] overflow-clip rounded-[clamp(10px,1.2vw,18px)] bg-[#DDE3E8] shadow-[0_24px_50px_rgba(5,11,28,.35)] will-change-transform">
        <div className="flex h-[clamp(16px,2.1vw,32px)] items-center gap-[clamp(3px,.45vw,7px)] px-[1.6%]">
          {[0, 1, 2].map((i) => (
            <i key={i} className="size-[clamp(5px,.65vw,10px)] rounded-full bg-[#9FB0BF]" />
          ))}
        </div>
        <img {...web} width="1280" height="800" loading="lazy" className="block h-auto w-full" />
      </div>
      <div data-device="phone" className={`${phone} bottom-0 left-0 w-[32%] lg:w-[27%]`}>{screens}</div>
    </div>
  )
}
