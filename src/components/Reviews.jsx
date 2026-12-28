import { reviews } from '../data/reviews.js'

/** Real customer reviews. Stays hidden until data/reviews.js has one. */
export default function Reviews() {
  if (!reviews.length) return null
  return (
    <section className="wrap pt-[clamp(64px,8vw,120px)]">
      <h2 className="section-title">What our customers say</h2>
      <ul className={`mt-[clamp(28px,4vw,56px)] grid gap-x-[clamp(32px,5vw,80px)] gap-y-12 ${reviews.length > 1 ? 'lg:grid-cols-2' : ''}`}>
        {reviews.map((r) => (
          <li key={r.name}>
            <blockquote className="text-[clamp(24px,2.4vw,34px)] leading-snug font-bold">{r.text}</blockquote>
            <p className="mt-5"><b>{r.name}</b><span className="block text-muted">{r.role}</span></p>
          </li>
        ))}
      </ul>
    </section>
  )
}
