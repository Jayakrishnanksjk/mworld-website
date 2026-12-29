import { promises } from '../data/home.js'

/** What customers can expect from us, in terms they can check. */
export default function Promises() {
  return (
    <section className="mt-[clamp(72px,9vw,136px)] bg-surface py-[clamp(64px,8vw,120px)]">
      <div className="wrap grid gap-x-[clamp(32px,5vw,80px)] gap-y-9 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1fr)]">
        <h2 className="section-title self-start lg:sticky lg:top-28">What you can hold us to</h2>
        <dl>
          {promises.map((p) => (
            <div key={p.title} className="border-t border-line py-7 last:border-b">
              <dt className="font-display text-[clamp(26px,2.4vw,35px)] leading-tight font-extrabold tracking-[-.02em]">{p.title}</dt>
              <dd className="mt-2 max-w-[48ch] text-[19px] leading-normal text-muted">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
