import Button from './Button.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { steps } from '../data/offer.js'
import { whatsappLink } from '../data/site.js'

/** The four steps in order, joined by a line from the first message to launch, ending with a clear CTA. */
export default function Steps() {
  return (
    <section className="mt-[clamp(64px,8vw,120px)] bg-surface py-[clamp(56px,7vw,104px)]">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-extrabold tracking-widest text-brand uppercase">Simple, transparent process</p>
            <h2 className="section-title mt-3">Four steps to launch</h2>
          </div>
          <Button href="/quote" variant="primary">
            Start Step 1 now
            <Icon name="arrowRight" className="size-4" />
          </Button>
        </div>

        <ol className="mt-[clamp(32px,4.4vw,64px)] grid gap-9 lg:grid-cols-4 lg:gap-0">
          {steps.map(({ title, text }, i) => (
            <li key={title} className="relative pl-18 lg:pt-20 lg:pr-9 lg:pl-0">
              {i < steps.length - 1 && <i aria-hidden="true" className="absolute top-12 -bottom-9 left-[23px] w-0.5 bg-brand/40 lg:top-[23px] lg:right-0 lg:bottom-auto lg:left-12 lg:h-0.5 lg:w-auto" />}
              <span aria-hidden="true" className="absolute top-0 left-0 grid size-12 place-items-center rounded-full bg-action font-display text-2xl leading-none font-extrabold text-white">{i + 1}</span>
              <h3 className="pt-2.5 text-[26px] leading-[1.1] tracking-[-.01em] lg:pt-0">{title}</h3>
              <p className="mt-2.5 max-w-[34ch] leading-normal text-muted">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col justify-between gap-4 rounded-[24px] border border-line bg-ink p-6 sm:flex-row sm:items-center sm:px-8">
          <p className="text-lg font-bold">
            Step 1 takes 2 minutes. <span className="text-muted font-semibold">Send us your business name on WhatsApp and we’ll take it from there.</span>
          </p>
          <Button
            href={whatsappLink('Hi 1000X, I’m ready for Step 1 — let’s discuss my project!')}
            target="_blank"
            rel="noopener"
            variant="primary"
            className="min-h-12 shrink-0 px-5 text-base"
          >
            <WhatsAppIcon className="size-4" />
            Message on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}
