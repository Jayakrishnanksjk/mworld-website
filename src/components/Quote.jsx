import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { budgets, isQualified, projectTypes, site, telLink, timelines, whatsappLink } from '../data/site.js'
import { quoteText, sendQuote } from '../data/sendQuote.js'
import { useRouter } from '../hooks/useRouter.jsx'
import { track } from '../lib/track.js'

const field =
  'mt-2 block w-full min-h-13 rounded-md border border-field-border bg-ink px-4 py-3 text-[17px] text-text transition-colors hover:border-muted focus:border-brand focus:outline-2 focus:outline-offset-0 focus:outline-brand user-invalid:border-alert'

function Field({ label, optional, as: Tag = 'input', className = '', ...props }) {
  return (
    <label className={`block font-semibold ${className}`}>
      {label}
      {optional && <span className="font-normal text-muted"> (optional)</span>}
      <Tag className={field} {...props} />
    </label>
  )
}

const Choice = ({ options, ...props }) => (
  <Field as="select" defaultValue="" {...props}>
    <option value="">Choose one</option>
    {options.map((o) => <option key={o}>{o}</option>)}
  </Field>
)

const main = projectTypes.slice(0, 5)

/** A link such as /quote?topic=Online%20store opens the form with that choice ticked. */
const topicFrom = (search) => {
  const topic = new URLSearchParams(search).get('topic')
  return projectTypes.includes(topic) ? topic : ''
}

function QuoteForm({ onDone, topic }) {
  const { search } = useRouter()
  const asked = topic ?? topicFrom(search)
  const [status, setStatus] = useState('idle')
  const [type, setType] = useState(asked)
  const started = useRef(false)

  useEffect(() => setType(asked), [asked])

  const start = () => {
    if (started.current) return
    started.current = true
    track('form_start', { form: 'enquiry' })
  }

  const submit = async (e) => {
    e.preventDefault()
    const by = e.nativeEvent.submitter?.value
    const { website, ...data } = Object.fromEntries(new FormData(e.currentTarget))
    const quote = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.trim()]))
    // People never see the "website" box, so anything in it was typed by a robot.
    if (website) return onDone({ result: 'sent', quote })
    setStatus('sending')
    try {
      const result = await sendQuote(quote, by)
      const details = { method: result, service: quote.type || 'Not chosen', budget: quote.budget || 'Not chosen', timeline: quote.timeline || 'Not chosen' }
      track('form_submit', details)
      if (isQualified(quote)) track('qualified_lead', details)
      onDone({ result, quote })
    } catch {
      setStatus('failed')
    }
  }

  // WhatsApp already gives us a way to reply, so only the other route needs an email address.
  const needEmail = (need) => (e) => (e.currentTarget.form.elements.email.required = need)
  const types = asked && !main.includes(asked) ? [asked, ...main] : main

  return (
    <form onSubmit={submit} onFocus={start} className="grid gap-5 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="font-semibold">What do you need?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {[...types.map((t) => [t, t]), ['Not sure yet', '']].map(([label, value]) => (
            <label
              key={label}
              className="inline-flex min-h-12 cursor-pointer items-center rounded-md border border-field-border px-4 font-semibold transition-colors hover:border-text has-checked:border-action has-checked:bg-action has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand"
            >
              <input type="radio" name="type" value={value} checked={type === value} onChange={() => setType(value)} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Your name" name="name" autoComplete="name" maxLength={100} required />
      <Field label="Business name" optional name="company" autoComplete="organization" maxLength={120} />
      <Field label="Phone" optional name="phone" type="tel" autoComplete="tel" maxLength={30} />
      <Field label="Email" optional name="email" type="email" autoComplete="email" maxLength={160} />
      <Choice label="Budget" optional name="budget" options={budgets} />
      <Choice label="When to start" optional name="timeline" options={timelines} />
      <Field as="textarea" label="About your project" optional name="details" rows={4} maxLength={3000} className="sm:col-span-2" />
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="sm:col-span-2">
        <div className="flex flex-wrap gap-3">
          <Button as="button" type="submit" value="whatsapp" onClick={needEmail(false)} variant="primary" className="min-h-14 w-full px-7 sm:w-auto">
            <WhatsAppIcon />Send on WhatsApp
          </Button>
          <Button as="button" type="submit" value="email" onClick={needEmail(true)} disabled={status === 'sending'} className="min-h-14 w-full px-7 sm:w-auto">
            {status === 'sending' ? 'Sending' : site.quoteEndpoint ? 'Send' : 'Send by email'}
          </Button>
        </div>
        <p className="mt-4 text-[16px] leading-snug text-muted">We only use these details to answer you. <a href="/privacy" className="underline underline-offset-4">Privacy</a></p>
        {status === 'failed' && (
          <p role="alert" className="mt-4 text-alert">
            Your enquiry wasn’t sent. Check your connection and try again, or email {site.email}.
          </p>
        )}
      </div>
    </form>
  )
}

function Done({ result, quote, onReset }) {
  const heading = useRef(null)
  const [copied, setCopied] = useState(null)
  useEffect(() => {
    heading.current.focus({ preventScroll: true })
    heading.current.scrollIntoView({ block: 'center' })
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(quoteText(quote))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const sent = result === 'sent'
  const app = result === 'whatsapp' ? 'WhatsApp' : 'Your email app'
  const to = result === 'whatsapp' ? `send it to ${site.whatsappShown}` : `email it to ${site.email}`
  return (
    <div className="flex min-h-[320px] flex-col items-start justify-center">
      <h3 ref={heading} tabIndex={-1} className="text-[clamp(30px,3.4vw,44px)] outline-none">
        {sent ? 'Enquiry sent' : result === 'whatsapp' ? 'One step left: press send in WhatsApp' : 'One step left: send the email'}
      </h3>
      <p className="mt-5 max-w-[44ch] text-muted">
        {sent
          ? `Thanks, ${quote.name}. We’ll reply to ${quote.email}.`
          : `${app} should have opened with your enquiry filled in. If it didn’t, copy the enquiry and ${to}.`}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {!sent && (
          <Button as="button" type="button" variant="primary" onClick={copy}>
            {copied ? 'Enquiry copied' : 'Copy enquiry'}
          </Button>
        )}
        <Button as="button" type="button" onClick={onReset}>Start a new enquiry</Button>
      </div>
      {copied === false && (
        <pre className="mt-6 w-full overflow-x-auto rounded-md border border-line p-4 font-sans text-base whitespace-pre-wrap select-all">{quoteText(quote)}</pre>
      )}
    </div>
  )
}

/** The enquiry form. `topic` ticks a project type, `title` and `text` fit it to the page it's on. */
export default function Quote({ topic, as: Title = 'h2', title = 'Tell us about your project', text = 'Send us a few lines. We’ll reply with our questions, then a plan and a price.' }) {
  const [done, setDone] = useState(null)

  return (
    <section id="quote" className="mt-[clamp(72px,9vw,136px)] mb-[calc(-1*clamp(64px,8vw,120px))] bg-action py-[clamp(56px,7vw,112px)] text-white">
      <div className="wrap grid gap-x-[clamp(32px,6vw,96px)] gap-y-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col">
          <Title className="max-w-[10ch] text-[clamp(50px,6.6vw,100px)] leading-[.94]">{title}</Title>
          <p className="mt-6 max-w-[34ch] text-[clamp(20px,1.6vw,23px)] leading-normal">{text}</p>
          <ul className="mt-8 grid gap-1 lg:mt-auto">
            {[
              ['WhatsApp', site.whatsappShown, whatsappLink(), <WhatsAppIcon key="i" className="size-6" />],
              ['Call', site.phone, telLink, <Icon key="i" name="phone" className="size-6" />],
              ['Email', site.email, `mailto:${site.email}`, <Icon key="i" name="mail" className="size-6" />],
            ].map(([label, value, href, icon]) => (
              <li key={label}>
                <a href={href} aria-label={`${label} ${value}`} {...(label === 'WhatsApp' && { target: '_blank', rel: 'noopener' })} className="group inline-flex min-h-12 items-center gap-4 rounded-md outline-white">
                  {icon}
                  <b className="text-[21px] underline-offset-5 group-hover:underline">{value}</b>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[17px]">{site.hours}</p>
        </div>
        <div className="relative rounded-lg bg-ink p-[clamp(22px,3.4vw,48px)] text-text">
          {done ? <Done {...done} onReset={() => setDone(null)} /> : <QuoteForm topic={topic} onDone={setDone} />}
        </div>
      </div>
    </section>
  )
}
