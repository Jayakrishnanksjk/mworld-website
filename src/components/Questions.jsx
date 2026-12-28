import Button from './Button.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { questions } from '../data/offer.js'
import { site, telLink, whatsappLink } from '../data/site.js'

export default function Questions() {
  return (
    <section className="wrap grid gap-x-[clamp(32px,5vw,80px)] gap-y-10 pt-[clamp(64px,8vw,120px)] lg:grid-cols-[minmax(0,.68fr)_minmax(0,1fr)]">
      <div>
        <p className="text-sm font-extrabold tracking-widest text-brand uppercase">FAQ</p>
        <h2 className="section-title mt-3">Common questions</h2>
        <div className="mt-8 rounded-[24px] border border-line bg-surface p-6">
          <h3 className="text-2xl">Still have a question?</h3>
          <p className="mt-2 text-base text-muted">
            Ask our Kerala engineering team directly — we reply fast on WhatsApp or phone.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button
              href={whatsappLink('Hi 1000X, I have a quick question before starting my project.')}
              target="_blank"
              rel="noopener"
              variant="primary"
              className="min-h-12 px-5 text-base"
            >
              <WhatsAppIcon className="size-4" />
              Ask on WhatsApp
            </Button>
            <Button href={telLink} className="min-h-12 px-4 text-base">
              <Icon name="phone" className="size-4" />
              {site.phone}
            </Button>
          </div>
        </div>
      </div>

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
