import { useId } from 'react'
import { BODY_LEFT, BODY_RIGHT, HEADS, WORDMARK } from '../data/logoPaths.js'

/** The orange figure's body, with the soft fold where the two figures meet. */
export function RightBody() {
  const id = useId()
  return (
    <>
      <defs>
        <linearGradient id={id} x1="16.39" y1="18.66" x2="19.8" y2="17.86" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E36903" />
          <stop offset="1" stopColor="#FF8200" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={BODY_RIGHT} className="fill-orange" />
      <path d={BODY_RIGHT} fill={`url(#${id})`} />
    </>
  )
}

export default function Logo({ className }) {
  return (
    <svg viewBox="0 4 114 32" className={className} role="img" aria-label="mWorld">
      <RightBody />
      <path d={BODY_LEFT} className="fill-cyan" />
      <circle {...HEADS.left} r={HEADS.r} className="fill-cyan" />
      <circle {...HEADS.right} r={HEADS.r} className="fill-orange" />
      {WORDMARK.map((d) => (
        <path key={d.slice(0, 16)} d={d} className="fill-text" />
      ))}
    </svg>
  )
}
