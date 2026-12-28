import { questions as common } from '../data/offer.js'

export default function Questions({ questions = common }) {
  return (
    <section className="wrap grid gap-x-[clamp(32px,5vw,80px)] gap-y-8 pt-[clamp(64px,8vw,120px)] lg:grid-cols-[minmax(0,.62fr)_minmax(0,1fr)]">
      <h2 className="section-title">Common questions</h2>
      <div className="border-t border-line">
        {questions.map(({ q, a }, i) => (
          <details key={q} name="questions" open={i === 0} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[clamp(20px,1.7vw,24px)] leading-snug font-bold [&::-webkit-details-marker]:hidden">
              {q}
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0 text-brand transition-transform duration-250 ease-soft group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 4v16M4 12h16" /></svg>
            </summary>
            <p className="max-w-[62ch] pb-6 text-[19px] text-muted">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
