import { steps as toLaunch } from '../data/offer.js'

/** Steps in order. The numbers grow heavier as the project gets closer to done, like the logo. */
export default function Steps({ title: heading = 'Four steps to your website', steps = toLaunch }) {
  return (
    <section className="wrap pt-[clamp(72px,9vw,136px)]">
      <h2 className="section-title max-w-[16ch]">{heading}</h2>
      <ol className="mt-[clamp(32px,4.4vw,64px)] grid gap-x-[clamp(24px,2.6vw,40px)] sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ title, text }, i) => (
          <li key={title} className="flex gap-6 border-t border-line py-6 lg:block lg:pb-0">
            <span aria-hidden="true" style={{ fontWeight: 160 + i * 266 }} className="w-9 shrink-0 font-display text-[64px] leading-[.85] text-brand lg:block lg:text-[104px]">{i + 1}</span>
            <div className="lg:mt-7">
              <h3 className="text-[27px] leading-[1.1] tracking-[-.01em]">{title}</h3>
              <p className="mt-2 max-w-[34ch] text-[18px] leading-normal text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
