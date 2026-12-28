import { GLYPHS, LOGO_BOX } from '../data/logoPaths.js'

/** The 1000X wordmark. It takes the colour of the text around it. */
export default function Logo({ className }) {
  return (
    <svg viewBox={LOGO_BOX} className={className} fill="currentColor" role="img" aria-label="1000X">
      {GLYPHS.map((d) => (
        <path key={d.slice(0, 16)} d={d} />
      ))}
    </svg>
  )
}
