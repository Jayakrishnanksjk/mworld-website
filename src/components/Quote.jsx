import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import Words from './Words.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { featureAddons, projectTypes, site, telLink, whatsappLink } from '../data/site.js'
import { quoteText, sendQuote } from '../data/sendQuote.js'
import { gsap, MOTION, useGSAP } from '../hooks/motion.js'
import { useRouter } from '../hooks/useRouter.jsx'

const field =
  'mt-2 block w-full rounded-[14px] border border-field-border bg-ink px-4 py-3 text-[17px] text-text transition-colors hover:border-muted focus:border-brand focus:outline-2 focus:outline-offset-0 focus:outline-brand'

function Field({ label, optional, as: Tag = 'input', className = '', ...props }) {
  return (
    <label className={`block font-semibold ${className}`}>
      {label}
      {optional && <span className="font-normal text-muted"> (optional)</span>}
      <Tag className={field} {...props} />
    </label>
  )
}

function matchInitialType(search) {
  const topic = new URLSearchParams(search).get('topic')?.toLowerCase() || ''
  if (!topic) return projectTypes[0]
  const found = projectTypes.find((t) => t.toLowerCase().includes(topic) || topic.includes(t.toLowerCase().split(' ')[0]))
  return found ?? projectTypes[0]
}

function QuoteForm({ onDone }) {
  const { search } = useRouter()
  const [status, setStatus] = useState('idle')
  const [selectedType, setSelectedType] = useState(() => matchInitialType(search))
  const [selectedFeatures, setSelectedFeatures] = useState([])

  useEffect(() => {
    setSelectedType(matchInitialType(search))
  }, [search])

  const toggleFeature = (feat) => {
    setSelectedFeatures((prev) => (prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]))
  }

  const submit = async (e) => {
    e.preventDefault()
    const by = e.nativeEvent.submitter?.value
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const quote = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.trim()]))
    if (selectedFeatures.length) quote.features = selectedFeatures.join(', ')
    setStatus('sending')
    try {
      onDone({ result: await sendQuote(quote, by), quote })
    } catch {
      setStatus('failed')
    }
  }

  const needEmail = (need) => (e) => (e.currentTarget.form.elements.email.required = need)

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="font-semibold">What do you want to build?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {projectTypes.map((type) => (
            <label
              key={type}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-field-border px-4 text-[15px] font-semibold transition-colors hover:border-text has-checked:border-action has-checked:bg-action has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand"
            >
              <input
                type="radio"
                name="type"
                value={type}
                checked={selectedType === type}
                onChange={() => setSelectedType(type)}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="sm:col-span-2">
        <legend className="font-semibold">
          Integrations &amp; features needed <span className="font-normal text-muted">(optional)</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {featureAddons.map((feat) => {
            const on = selectedFeatures.includes(feat)
            return (
              <button
                key={feat}
                type="button"
                aria-pressed={on}
                onClick={() => toggleFeature(feat)}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition ${
                  on
                    ? 'border-brand bg-brand/20 text-brand'
                    : 'border-line bg-ink text-muted hover:border-text hover:text-text'
                }`}
              >
                {on && <Icon name="check" className="size-3.5" />}
                {feat}
              </button>
            )
          })}
        </div>
      </fieldset>

      <Field label="Your name" name="name" autoComplete="name" maxLength={100} required />
      <Field label="Company / Shop name" optional name="company" autoComplete="organization" maxLength={120} />
      <Field label="Email" name="email" type="email" autoComplete="email" maxLength={160} required />
      <Field label="Phone / WhatsApp" optional name="phone" type="tel" autoComplete="tel" maxLength={30} />
      <Field
        as="textarea"
        label="About your project"
        name="details"
        rows={4}
        maxLength={3000}
        required
        placeholder="Tell us about your business, billing software (e.g. TallyPrime), delivery needs, or target launch date"
        className="sm:col-span-2"
      />
      <div className="sm:col-span-2">
        <div className="flex flex-wrap gap-3">
          <Button as="button" type="submit" value="whatsapp" onClick={needEmail(false)} variant="primary" className="min-h-[56px] w-full px-7 sm:w-auto">
            <WhatsAppIcon />Send on WhatsApp
          </Button>
          <Button as="button" type="submit" value="email" onClick={needEmail(true)} disabled={status === 'sending'} className="min-h-[56px] w-full px-7 sm:w-auto">
            {status === 'sending' ? 'Sending request' : site.quoteEndpoint ? 'Request a quote' : 'Send by email'}
          </Button>
        </div>
        {status === 'failed' && (
          <p role="alert" className="mt-4 text-alert">
            Your request wasn’t sent. Check your connection and try again, or email {site.email}.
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
        {sent ? 'Request sent' : result === 'whatsapp' ? 'One step left: press send in WhatsApp' : 'One step left: send the email'}
      </h3>
      <p className="mt-5 max-w-[44ch] text-muted">
        {sent
          ? `Thanks, ${quote.name}. We’ll reply to ${quote.email}.`
          : `${app} should have opened with your request filled in. If it didn’t, copy the request and ${to}.`}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {!sent && (
          <Button as="button" type="button" variant="primary" onClick={copy}>
            {copied ? 'Request copied' : 'Copy request'}
          </Button>
        )}
        <Button as="button" type="button" onClick={onReset}>Start a new request</Button>
      </div>
      {copied === false && (
        <pre className="mt-6 w-full overflow-x-auto rounded-[14px] border border-line p-4 font-sans text-base whitespace-pre-wrap select-all">{quoteText(quote)}</pre>
      )}
    </div>
  )
}

export default function Quote() {
  const [done, setDone] = useState(null)
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.fromTo('[data-sheet]', { scale: 0.94, y: 40 }, {
          scale: 1, y: 0, transformOrigin: '50% 0%', ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 35%', scrub: 0.4 },
        })
        gsap.fromTo('h2 [data-word]', { yPercent: 115 }, {
          yPercent: 0, stagger: 0.08, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: root.current, start: 'top 65%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="quote" className="wrap pt-[clamp(48px,7vw,100px)] pb-6 scroll-mt-[calc(-1*clamp(32px,5.5vw,84px))] md:pb-8">
      <div data-sheet className="grid overflow-clip rounded-[26px] bg-surface lg:grid-cols-[minmax(0,.78fr)_minmax(0,1.22fr)] lg:rounded-[32px]">
        <div className="flex flex-col px-[26px] pt-9 lg:p-[clamp(28px,4vw,52px)] lg:pb-0">
          <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-brand/15 px-3.5 py-1 text-xs font-extrabold text-brand uppercase">
            <span className="size-2 rounded-full bg-[#25d366]" />
            Fast reply within 2 hours · Zero obligation
          </span>
          <h2 className="section-title"><Words>Get a quote</Words></h2>
          <p className="mt-5 max-w-[32ch] text-lg text-muted">
            Tell us what you want to build — website, store, app, Group Shopping, or billing &amp; API integrations — and we’ll reply with a clear price and plan.
          </p>
          <ul className="mt-7 grid gap-1 lg:mt-auto lg:pb-[clamp(28px,4vw,52px)]">
            {[
              ['WhatsApp', site.whatsappShown, whatsappLink(), <WhatsAppIcon key="i" />],
              ['Call', site.phone, telLink, <Icon key="i" name="phone" />],
              ['Email', site.email, `mailto:${site.email}`, <Icon key="i" name="mail" />],
            ].map(([label, value, href, icon]) => (
              <li key={label}>
                <a href={href} {...(label === 'WhatsApp' && { target: '_blank', rel: 'noopener' })} className="group flex items-center gap-3.5 rounded-2xl py-2">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-action text-white transition-colors group-hover:bg-action-deep">{icon}</span>
                  <span className="leading-tight">
                    <span className="block text-base text-muted">{label}</span>
                    <b className="block text-xl underline-offset-4 group-hover:underline">{value}</b>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="px-[26px] pt-8 pb-9 lg:p-[clamp(28px,4vw,52px)]">
          {done ? <Done {...done} onReset={() => setDone(null)} /> : <QuoteForm onDone={setDone} />}
        </div>
      </div>
    </section>
  )
}
