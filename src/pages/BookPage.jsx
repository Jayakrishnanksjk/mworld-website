import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.jsx'
import { Icon, WhatsAppIcon } from '../components/Icons.jsx'
import {
  addMonth, bookingText, businessTypes, firstDay, freeTimes, goals, lastDay, monthDays, nextOpenDays, pageOptions, readyItems, sendBooking, showDate,
} from '../data/booking.js'
import { projects } from '../data/projects.js'
import { site } from '../data/site.js'
import { designTemplates } from '../data/templates.js'
import { Link, usePageMeta, useRouter } from '../hooks/useRouter.jsx'
import { track } from '../lib/track.js'

const NOT_SURE = 'Not sure yet, help me choose'
const box =
  'mt-2 block w-full rounded-md border border-field-border bg-ink px-4 py-3 text-[17px] font-normal text-text transition-colors hover:border-muted focus:border-brand focus:outline-2 focus:outline-offset-0 focus:outline-brand'
const choice =
  'inline-flex min-h-11 cursor-pointer items-center rounded-md border border-field-border px-4 text-[16px] font-semibold transition-colors hover:border-text has-checked:border-action has-checked:bg-action has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand'

function Field({ label, optional, hint, as: Tag = 'input', className = '', ...props }) {
  return (
    <label className={`block font-semibold ${className}`}>
      {label}
      {optional && <span className="font-normal text-muted"> (optional)</span>}
      {hint && <span className="block text-[16px] leading-snug font-normal text-muted">{hint}</span>}
      <Tag className={box} {...props} />
    </label>
  )
}

function Choices({ label, name, items }) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className="font-semibold">{label} <span className="font-normal text-muted">(optional)</span></legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {items.map((item) => (
          <label key={item} className={choice}>
            <input type="checkbox" name={name} value={item} className="sr-only" />
            {item}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Step({ number, title, text, id, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line pt-8 pb-12 first:border-0 first:pt-0">
      <div className="flex items-start gap-4">
        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-action font-display text-[22px] leading-none font-extrabold text-white">{number}</span>
        <div>
          <h2 id={`${id}-title`} className="pt-1 text-[clamp(30px,3vw,40px)]">{title}</h2>
          {text && <p className="mt-2 max-w-[56ch] text-muted">{text}</p>}
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function Calendar({ date, onPick }) {
  const [month, setMonth] = useState((date ?? nextOpenDays(1)[0] ?? firstDay).slice(0, 7))
  const arrow = 'grid size-11 place-items-center rounded-full border border-field-border transition-colors hover:border-action hover:bg-action hover:text-white disabled:pointer-events-none disabled:opacity-35'
  return (
    <div className="rounded-lg border border-line bg-surface p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Previous month" disabled={month <= firstDay.slice(0, 7)} onClick={() => setMonth(addMonth(month, -1))} className={arrow}>
          <Icon name="arrowLeft" className="size-4" />
        </button>
        <h3 aria-live="polite" className="text-[24px]">{showDate(`${month}-01`, { month: 'long', year: 'numeric' })}</h3>
        <button type="button" aria-label="Next month" disabled={month >= lastDay.slice(0, 7)} onClick={() => setMonth(addMonth(month, 1))} className={arrow}>
          <Icon name="arrowRight" className="size-4" />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center sm:gap-1.5">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
          <span key={d} aria-hidden="true" className="pb-1 text-[15px] font-semibold text-muted">{d}</span>
        ))}
        {monthDays(month).map((d, i) => {
          if (!d) return <span key={i} />
          const open = freeTimes(d).length > 0
          return (
            <button
              key={d}
              type="button"
              disabled={!open}
              aria-pressed={d === date}
              aria-label={`${showDate(d)}${open ? '' : ', not available'}`}
              onClick={() => onPick(d)}
              className={`grid h-12 place-items-center rounded-md text-[18px] font-bold tabular-nums transition-colors ${
                d === date ? 'bg-action text-white' : open ? 'bg-ink text-text ring-1 ring-field-border hover:ring-3 hover:ring-brand' : 'font-normal text-muted line-through decoration-1'
              }`}
            >
              {Number(d.slice(8))}
            </button>
          )
        })}
      </div>
      <p className="mt-4 text-[16px] text-muted">Days with a box are open. Crossed-out days are not.</p>
    </div>
  )
}

/** Our own work, to point at as a reference. */
function OurWork() {
  const item = (name, src) => (
    <label key={name} className="group relative cursor-pointer rounded-md border-2 border-line p-1.5 transition-colors hover:border-field-border has-checked:border-action has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand">
      <input type="checkbox" name="ours" value={name} className="peer sr-only" />
      <img src={src} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-[8px] object-cover object-top" />
      <span className="block px-1 pt-1.5 pb-0.5 text-[15px] leading-tight font-semibold">{name}</span>
      <span aria-hidden="true" className="absolute top-3 right-3 hidden size-7 place-items-center rounded-full bg-action text-white peer-checked:grid"><Icon name="check" className="size-4" /></span>
    </label>
  )
  const grid = 'mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4'
  return (
    <fieldset className="sm:col-span-2">
      <legend className="font-semibold">Anything of ours you like? <span className="font-normal text-muted">(optional)</span></legend>
      <p className="text-[16px] text-muted">Tick as many as you want. We’ll borrow the ideas you like.</p>
      <div className={grid}>{projects.map((p) => item(p.name, p.web?.src ?? p.phones[1].src))}</div>
      <details className="mt-3">
        <summary className="inline-flex min-h-11 cursor-pointer items-center font-bold underline decoration-brand decoration-2 underline-offset-5">Show the templates too</summary>
        <div className={grid}>{designTemplates.map((t) => item(t.name, t.previewImg))}</div>
      </details>
    </fieldset>
  )
}

function Done({ result, booking, onBack }) {
  const heading = useRef(null)
  const [copied, setCopied] = useState(null)
  useEffect(() => {
    heading.current.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bookingText(booking))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  const sent = result === 'sent'
  const app = result === 'whatsapp' ? 'WhatsApp' : 'Your email app'
  const to = result === 'whatsapp' ? `send it to ${site.whatsappShown}` : `email it to ${site.email}`
  return (
    <div className="max-w-[720px]">
      <h1 ref={heading} tabIndex={-1} className="text-[clamp(40px,5vw,68px)] outline-none">
        {sent ? 'Booking request sent' : result === 'whatsapp' ? 'One step left: press send in WhatsApp' : 'One step left: send the email'}
      </h1>
      <p className="mt-5 text-[20px] text-muted">
        {!sent && `${app} should have opened with your details filled in. If it didn’t, copy them and ${to}. `}
        We’ll reply to confirm {showDate(booking.date)} at {booking.time}. Your slot is booked once we confirm it.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {!sent && <Button as="button" type="button" variant="primary" onClick={copy}>{copied ? 'Details copied' : 'Copy my details'}</Button>}
        <Button as="button" type="button" onClick={onBack}>Change something</Button>
      </div>
      <pre className="mt-8 rounded-lg border border-line bg-surface p-5 font-sans text-[17px] leading-relaxed whitespace-pre-wrap wrap-anywhere select-all">{bookingText(booking).replaceAll('*', '')}</pre>
    </div>
  )
}

/** Book a live build session: a template, a free slot, then everything we need to prepare. */
export default function BookPage() {
  usePageMeta('Book a live build session | 1000X', 'Pick a website template, choose a free day and build your website live with our developer.')
  const { search } = useRouter()
  const params = new URLSearchParams(search)
  const asked = params.get('date')
  const [slug, setSlug] = useState(() => designTemplates.find((t) => t.slug === params.get('template'))?.slug ?? '')
  const [date, setDate] = useState(() => (asked && freeTimes(asked).length ? asked : null))
  const [time, setTime] = useState(null)
  const [missing, setMissing] = useState(false)
  const [status, setStatus] = useState('idle')
  const [done, setDone] = useState(null)
  const template = designTemplates.find((t) => t.slug === slug)
  const categories = [...new Set(designTemplates.map((t) => t.category))]

  const pickDate = (d) => {
    setDate(d)
    if (!freeTimes(d).includes(time)) setTime(null)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!date || !time) {
      setMissing(true)
      document.getElementById('slot').scrollIntoView({ block: 'start' })
      return
    }
    const by = e.nativeEvent.submitter?.value
    const form = new FormData(e.currentTarget)
    const booking = Object.fromEntries([...new Set(form.keys())].map((k) => [k, form.getAll(k).map((v) => v.trim()).join(', ')]))
    Object.assign(booking, { template: template?.name ?? NOT_SURE, date, time })
    setStatus('sending')
    try {
      const result = await sendBooking(booking, by)
      track('meeting_booked', { method: result, template: booking.template })
      setDone({ result, booking })
      setStatus('idle')
    } catch {
      setStatus('failed')
    }
  }
  const needEmail = (need) => (e) => (e.currentTarget.form.elements.email.required = need)

  return (
    <div className="wrap pt-[clamp(48px,6vw,88px)] pb-6">
      {done && <Done {...done} onBack={() => setDone(null)} />}

      {/* Hidden, not removed, so "Change something" brings every answer back. */}
      <div hidden={Boolean(done)}>
        <h1 className="max-w-[16ch] text-[clamp(46px,6.4vw,92px)]">Book your live build</h1>
        <p className="mt-5 max-w-[52ch] text-[20px] text-muted">
          Choose a template and a free slot, then tell us about your business. The more we know, the more we can finish while you watch.
        </p>

        <form onSubmit={submit} className="mt-12 grid items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0">
            <Step number="1" id="template" title="Your template">
              <div className="grid items-center gap-6 sm:grid-cols-2">
                <div>
                  <Field as="select" label="Start from" value={slug} onChange={(e) => setSlug(e.target.value)}>
                    <option value="">{NOT_SURE}</option>
                    {categories.map((c) => (
                      <optgroup key={c} label={c}>
                        {designTemplates.filter((t) => t.category === c).map((t) => <option key={t.slug} value={t.slug}>{t.name}: {t.industry}</option>)}
                      </optgroup>
                    ))}
                  </Field>
                  <p className="mt-3 text-[17px] text-muted">{template ? template.tagline : 'Tell us about your business below and we’ll suggest one.'}</p>
                  <Link href="/templates" className="mt-2 inline-flex min-h-11 items-center font-bold underline decoration-brand decoration-2 underline-offset-5">See all {designTemplates.length} templates</Link>
                </div>
                {template ? (
                  <img src={template.previewImg} alt={`${template.name} home page`} width="1280" height="800" className="h-auto w-full rounded-md border border-line" />
                ) : (
                  <div aria-hidden="true" className="grid grid-cols-2 gap-2.5">
                    {designTemplates.filter((_, i) => i % 5 === 0).slice(0, 4).map((t) => <img key={t.slug} src={t.previewImg} alt="" className="aspect-[16/10] w-full rounded-md border border-line object-cover object-top" />)}
                  </div>
                )}
              </div>
            </Step>

            <Step number="2" id="slot" title="Your day and time" text="All times are Indian time. We’ll confirm your slot after you send this.">
              <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_220px]">
                <Calendar date={date} onPick={pickDate} />
                <fieldset>
                  <legend className="font-semibold">{date ? `Free on ${showDate(date, { weekday: 'short', day: 'numeric', month: 'long' })}` : 'Pick a day to see the times'}</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2 xl:grid-cols-1">
                    {(date ? freeTimes(date) : []).map((t) => (
                      <label key={t} className={`${choice} justify-center min-h-12!`}>
                        <input type="radio" name="time" value={t} checked={time === t} onChange={() => setTime(t)} className="sr-only" />
                        {t}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
              {missing && !(date && time) && <p role="alert" className="mt-4 font-bold text-alert">{date ? 'Choose a time to go with your day.' : 'Choose a day and a time.'}</p>}
            </Step>

            <Step number="3" id="business" title="Your business">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Business name" name="business" autoComplete="organization" maxLength={120} required />
                <Field as="select" label="Type of business" name="type" defaultValue="" required>
                  <option value="" disabled>Choose one</option>
                  {businessTypes.map((t) => <option key={t}>{t}</option>)}
                </Field>
                <Field as="textarea" className="sm:col-span-2" label="What do you do?" hint="What you sell, who buys it, and what makes people choose you." name="about" rows={4} maxLength={800} required />
                <Field label="Where are you?" optional name="place" placeholder="Town, or all your branches" maxLength={160} />
                <Field label="Website or social page now" optional name="current" placeholder="Link or Instagram name" maxLength={200} />
              </div>
            </Step>

            <Step number="4" id="website" title="Your website">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field as="textarea" className="sm:col-span-2" label="What’s the idea?" hint="How it should feel, what people should see first, anything you already have in mind." name="concept" rows={5} maxLength={1000} required />
                <Choices label="What should it do for you?" name="goals" items={goals} />
                <Choices label="Which pages do you need?" name="pages" items={pageOptions} />
                <Field label="Colours and style" optional name="style" placeholder="Green and gold, simple" maxLength={160} />
                <Field label="Languages" optional name="languages" placeholder="English, Malayalam" maxLength={100} />
                <Field as="textarea" className="sm:col-span-2" label="Websites you like" optional hint="Paste the links, and say what you like about each one." name="links" rows={3} maxLength={700} />
                <OurWork />
                <Choices label="What do you have ready?" name="ready" items={readyItems} />
                <Field label="When do you need it?" optional name="deadline" type="date" min={firstDay} />
                <Field label="Anything else?" optional name="notes" maxLength={300} />
              </div>
            </Step>

            <Step number="5" id="contact" title="How do we reach you?">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" autoComplete="name" maxLength={100} required />
                <Field label="WhatsApp number" name="phone" type="tel" autoComplete="tel" pattern="[+0-9 \-]{8,20}" title="A phone number, such as 98765 43210" maxLength={20} required />
                <Field className="sm:col-span-2" label="Email" optional name="email" type="email" autoComplete="email" maxLength={160} />
              </div>
            </Step>
          </div>

          <aside aria-label="Your booking" className="rounded-lg bg-action p-6 text-white lg:sticky lg:top-28 lg:p-7">
            <h2 className="text-[30px]">Your booking</h2>
            <dl className="mt-5 grid gap-4 text-[18px] leading-snug">
              <div><dt>Template</dt><dd className="font-bold">{template?.name ?? 'We’ll help you choose'}</dd></div>
              <div><dt>Day</dt><dd className="font-bold">{date ? showDate(date) : 'Not chosen yet'}</dd></div>
              <div><dt>Time</dt><dd className="font-bold">{time ?? 'Not chosen yet'}</dd></div>
            </dl>
            <Button as="button" type="submit" value="whatsapp" onClick={needEmail(false)} variant="invert" className="mt-7 min-h-[56px] w-full border-white! bg-white! px-5 text-[#154fa6]! hover:bg-[#dbe9fd]!">
              <WhatsAppIcon />Book now
            </Button>
            <button type="submit" value="email" onClick={needEmail(true)} disabled={status === 'sending'} className="mt-2 min-h-11 w-full font-bold underline decoration-2 underline-offset-5 outline-white">
              {status === 'sending' ? 'Sending' : 'Send by email instead'}
            </button>
            <p className="mt-3 text-[16px] leading-snug">This opens WhatsApp with your details typed in. Nothing to pay now.</p>
            {status === 'failed' && <p role="alert" className="mt-4 rounded-md bg-white p-3 font-bold text-[#a32a06]">That didn’t send. Check your connection and try again, or use WhatsApp.</p>}
          </aside>
        </form>
      </div>
    </div>
  )
}
