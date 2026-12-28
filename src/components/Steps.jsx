import { steps as toLaunch } from '../data/offer.js'

/** Steps in order, joined by a line from the first to the last. */
export default function Steps({ title: heading = 'Four steps to your website', steps = toLaunch }) {
  return (
    <section className="mt-[clamp(64px,8vw,120px)] bg-surface py-[clamp(56px,7vw,104px)]">
      <div className="wrap">
        <h2 className="section-title">{heading}</h2>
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
      </div>
    </section>
  )
}
