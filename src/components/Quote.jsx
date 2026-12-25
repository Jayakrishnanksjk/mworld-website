import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import FigurePair from './FigurePair.jsx'
import Words from './Words.jsx'
import { projectTypes, site } from '../data/site.js'
import { quoteText, sendQuote } from '../data/sendQuote.js'
import { gsap, MOTION, useGSAP } from '../hooks/motion.js'

const field =
  'mt-2 block w-full rounded-[14px] border border-field-border bg-ink px-4 py-3 text-[17px] text-text transition-colors hover:border-muted focus:border-cyan focus:outline-2 focus:outline-offset-0 focus:outline-cyan'

function Field({ label, optional, as: Tag = 'input', className = '', ...props }) {
  return (
    <label className={`block font-semibold ${className}`}>
      {label}
      {optional && <span className="font-normal text-muted"> (optional)</span>}
      <Tag className={field} {...props} />
    </label>
  )
}

function QuoteForm({ onDone }) {
  const [status, setStatus] = useState('idle')

  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const quote = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.trim()]))
    setStatus('sending')
    try {
      onDone({ result: await sendQuote(quote), quote })
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="font-semibold">What do you need?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {projectTypes.map((type, i) => (
            <label
              key={type}
              className="inline-flex min-h-12 cursor-pointer items-center rounded-[14px] border border-[#5b6d92] px-4.5 font-semibold transition-colors hover:border-text has-checked:border-text has-checked:bg-text has-checked:text-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-cyan"
            >
              <input type="radio" name="type" value={type} defaultChecked={i === 0} className="sr-only" />
              {type}
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Your name" name="name" autoComplete="name" maxLength={100} required />
      <Field label="Company" optional name="company" autoComplete="organization" maxLength={120} />
      <Field label="Email" name="email" type="email" autoComplete="email" maxLength={160} required />
      <Field label="Phone" optional name="phone" type="tel" autoComplete="tel" maxLength={30} />
      <Field
        as="textarea"
        label="About your project"
        name="details"
        rows={5}
        maxLength={3000}
        required
        placeholder="What it should do, who will use it, and when you need it"
        className="sm:col-span-2"
      />
      <div className="sm:col-span-2">
        <Button as="button" type="submit" variant="primary" disabled={status === 'sending'} className="min-h-[56px] w-full px-8 sm:w-auto">
          {status === 'sending' ? 'Sending request' : 'Request a quote'}
        </Button>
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
  useEffect(() => heading.current.focus({ preventScroll: true }), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(quoteText(quote))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const sent = result === 'sent'
  return (
    <div className="flex min-h-[320px] flex-col items-start justify-center">
      <h3 ref={heading} tabIndex={-1} className="text-[clamp(30px,3.4vw,44px)] outline-none">
        {sent ? 'Request sent' : 'One step left: send the email'}
      </h3>
      <p className="mt-5 max-w-[44ch] text-muted">
        {sent
          ? `Thanks, ${quote.name}. We’ll reply to ${quote.email}.`
          : `Your email app should have opened with your request filled in. If it didn’t, copy the request and email it to ${site.email}.`}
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
        gsap.fromTo('[data-sheet]', { scale: 0.9, y: 60 }, {
          scale: 1, y: 0, transformOrigin: '50% 0%', ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 30%', scrub: 0.4 },
        })
        gsap.fromTo('h2 [data-word]', { yPercent: 115 }, {
          yPercent: 0, stagger: 0.08, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: root.current, start: 'top 60%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="quote" className="wrap pt-[clamp(48px,7vw,100px)] pb-6 scroll-mt-[calc(-1*clamp(32px,5.5vw,84px))] md:pb-8">
      <div data-sheet className="grid overflow-clip rounded-[26px] bg-surface lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:rounded-[32px]">
        <div className="flex flex-col px-[26px] pt-9 lg:p-[clamp(28px,4vw,56px)] lg:pb-0">
          <h2 className="section-title"><Words>Get a quote</Words></h2>
          <p className="mt-5 max-w-[32ch] text-lg text-muted">Tell us what you want to build and we’ll reply with a price and a plan.</p>
          <FigurePair className="mt-auto hidden w-[78%] pt-12 lg:block" />
        </div>
        <div className="px-[26px] pt-8 pb-9 lg:p-[clamp(28px,4vw,56px)]">
          {done ? <Done {...done} onReset={() => setDone(null)} /> : <QuoteForm onDone={setDone} />}
        </div>
      </div>
    </section>
  )
}
