import { useState } from 'react'
import Button from './Button.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { whatsappLink } from '../data/site.js'

// 0 shows the price for one month.
const PERIODS = [[0, 'Monthly'], [1, '1 year'], [2, '2 years'], [3, '3 years']]
const rupees = (n) => (n ? `₹${n.toLocaleString('en-IN')}` : 'Free')
const sum = (years, n) => years.slice(0, n).reduce((a, b) => a + b, 0)

function ProviderLogo({ name }) {
  if (name === 'Host.co.in') {
    return (
      <span className="inline-flex items-center" aria-label="host.co.in">
        <svg viewBox="0 0 184 44" className="h-9 w-auto" role="img" aria-hidden="true" fill="none">
          <text
            x="0"
            y="29"
            fill="#ffffff"
            fontFamily="var(--font-sans)"
            fontWeight="800"
            fontSize="31"
            letterSpacing="-0.03em"
          >
            host.co.in
          </text>
          <path
            d="M72 34.5 C86 43, 108 43, 121 34.5"
            stroke="#ffc933"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
    )
  }

  if (name === 'Hostinger') {
    return (
      <span className="inline-flex items-center gap-2.5" aria-label="Hostinger">
        <svg viewBox="0 0 26 32" className="h-8 w-auto shrink-0" role="img" aria-hidden="true" fill="none">
          <path d="M18 2L24 5V14.5L18 12.5V2Z" fill="#7c5cff" />
          <path d="M2 18L8 20V30L2 27V18Z" fill="#7c5cff" />
          <path d="M2 2L8 5V12.5L24 17.5V30L18 27V20L2 15V2Z" fill="#7c5cff" />
        </svg>
        <span className="font-display text-[clamp(26px,2.2vw,32px)] leading-none font-extrabold tracking-[-.02em] text-text">
          Hostinger<sup className="ml-0.5 text-[11px] font-bold opacity-70">®</sup>
        </span>
      </span>
    )
  }

  if (name === 'AWS Lightsail') {
    return (
      <span className="inline-flex items-center gap-2.5" aria-label="AWS Lightsail">
        <svg viewBox="0 0 78 40" className="h-9 w-auto shrink-0" role="img" aria-hidden="true" fill="none">
          <text
            x="2"
            y="24"
            fill="currentColor"
            fontFamily="var(--font-sans)"
            fontWeight="800"
            fontSize="30"
            letterSpacing="-0.04em"
          >
            aws
          </text>
          <path d="M4 29.5 C22 38.5, 50 38.5, 68 29.5" stroke="#FF9900" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M63 26.8 L70.5 28.2 L67.2 34.5" stroke="#FF9900" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="h-6 w-px bg-line" aria-hidden="true" />
        <span className="font-display text-[clamp(22px,1.9vw,26px)] leading-none font-bold text-text">
          Lightsail
        </span>
      </span>
    )
  }

  return <span>{name}</span>
}

// Host.co.in plans. `years` is what each of the first three years costs.
const PLANS = [
  { id: 'SM-V1', monthly: 449, years: [0, 5388, 5388], specs: ['2 vCPU, 4th Gen AMD EPYC', '4 GB DDR5', '75 GB NVMe', '1 TB a month, 1 Gbps'] },
  { id: 'SM-V2', monthly: 699, years: [8388, 8388, 8388], specs: ['3 vCPU, 4th Gen AMD EPYC', '8 GB DDR5', '150 GB NVMe', '2 TB a month, 1 Gbps'] },
  { id: 'SM-V3', monthly: 1299, years: [15588, 15588, 15588], specs: ['4 vCPU, 4th Gen AMD EPYC', '16 GB DDR5', '250 GB NVMe', '3 TB a month, 1 Gbps'] },
]
const OTHERS = [
  {
    name: 'Hostinger',
    plan: 'KVM 2',
    monthly: 799,
    years: [9588, 9588, 14388],
    note: 'Offer price, if you pay for 24 months at once. It renews at ₹1,199 a month.',
    specs: ['2 vCPU', '8 GB', '100 GB NVMe', '8 TB a month'],
  },
  {
    name: 'AWS Lightsail',
    plan: '$24 plan',
    monthly: 2088,
    years: [25056, 25056, 25056],
    note: 'An estimate at ₹87 to the dollar. AWS bills in US dollars, so it changes with the exchange rate.',
    specs: ['2 vCPU', '4 GB', '80 GB SSD', '5 TB a month'],
  },
]

/** One company. `ours` is the one we recommend, on a solid blue panel. */
function Host({ name, plan, period, monthly, years, note, specs, ours, children }) {
  const freeStart = years[0] === 0 && period < 2
  const total = period ? sum(years, period) : monthly
  const line = ours ? 'border-white/30' : 'border-line'
  const quiet = ours ? '' : 'text-muted'

  const hasFreeYear = years[0] === 0

  return (
    <li className={`flex flex-col px-[clamp(20px,2.4vw,36px)] py-[clamp(26px,2.6vw,40px)] ${ours ? 'rounded-lg bg-action text-white' : 'max-lg:border-b max-lg:border-line lg:border-y lg:border-r lg:border-line lg:last:rounded-r-lg'}`}>
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center">
          <ProviderLogo name={name} />
        </h3>
        {ours && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ffe066] to-[#ffc21a] px-3.5 py-1 text-[13px] font-extrabold tracking-[.01em] text-[#081a3a] shadow-[0_4px_14px_rgba(255,201,51,0.38)] ring-1 ring-white/40">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true">
              <path d="M8 1.2l1.95 4.08 4.5.62-3.27 3.15.8 4.48L8 11.38l-3.98 2.15.8-4.48L1.55 5.9l4.5-.62L8 1.2z" />
            </svg>
            {hasFreeYear ? 'Year 1 FREE' : 'Recommended'}
          </span>
        )}
      </div>
      <p className={`mt-1.5 text-[17px] ${quiet}`}>{plan}</p>
      <p className="mt-4 flex flex-wrap items-end gap-x-3 font-display leading-[.86] font-extrabold tracking-[-.03em] lg:h-[118px] lg:flex-nowrap">
        {freeStart ? (
          <>
            <span className="text-[clamp(104px,9.4vw,136px)] text-[#ffc933]">Free</span>{' '}
            <span className="pb-1.5 text-[25px] leading-[1.05] tracking-normal">for your<br />first year</span>
          </>
        ) : (
          <>
            <span className="text-[clamp(52px,4.6vw,70px)]">{rupees(total)}</span>{' '}
            <span className="pb-0.5 text-[23px] leading-none tracking-normal whitespace-nowrap">{period ? (period === 1 ? 'for a year' : `for ${period} years`) : 'a month'}</span>
          </>
        )}
      </p>
      <p className={`mt-4 text-[17px] leading-snug lg:min-h-[72px] ${ours ? 'font-semibold' : ''}`}>{note}</p>

      <dl className="mt-5 grid grid-cols-3 gap-1.5">
        {years.map((cost, i) => (
          <div
            key={i}
            className={`rounded-md border px-2.5 py-2 leading-tight ${
              cost
                ? line
                : 'border-[#ffe57f] bg-gradient-to-br from-[#ffe066] to-[#ffb800] text-[#081a3a] shadow-[0_6px_18px_rgba(255,201,51,0.32)]'
            }`}
          >
            <dt className={`text-[14px] ${cost ? quiet : 'font-bold uppercase tracking-[.03em] text-[#081a3a]/80'}`}>Year {i + 1}</dt>
            <dd className={`text-[19px] font-extrabold ${cost ? '' : 'flex items-baseline gap-1'}`}>
              {cost ? (
                rupees(cost)
              ) : (
                <>
                  <span>Free</span>
                  <span className="text-[12px] font-bold opacity-75">₹0</span>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <dl className="mt-5 text-[17px] leading-snug">
        {['Processor', 'Memory', 'Storage', 'Data'].map((label, i) => (
          <div key={label} className={`flex justify-between gap-4 border-t py-2.5 ${line}`}>
            <dt className={quiet}>{label}</dt>
            <dd className="text-right font-semibold">{specs[i]}</dd>
          </div>
        ))}
      </dl>
      {children}
    </li>
  )
}

/** Three hosts side by side, by the month or over one, two or three years. */
export default function HostingComparison() {
  const [period, setPeriod] = useState(0)
  const [plan, setPlan] = useState(PLANS[0])
  const free = plan.years[0] === 0
  const less = OTHERS.map((o) => [o.name, sum(o.years, 3) - sum(plan.years, 3)]).filter(([, saved]) => saved > 0)

  return (
    <section id="hosting" className="wrap pt-[clamp(72px,9vw,136px)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h2 className="section-title max-w-[14ch]">What store hosting costs</h2>
          <p className="mt-5 max-w-[54ch] text-[19px] leading-normal text-muted">
            Every online store needs a fast server to stay online. Compare what you’ll actually pay over 1 to 3 years — with your first year free on our recommended plan.
          </p>
        </div>
        <div role="group" aria-label="Show the price" className="flex flex-wrap gap-2">
          {PERIODS.map(([y, label]) => (
            <button
              key={y}
              type="button"
              aria-pressed={period === y}
              onClick={() => setPeriod(y)}
              className="min-h-11 rounded-md border border-field-border px-4 text-[17px] font-bold transition-colors hover:border-text aria-pressed:border-action aria-pressed:bg-action aria-pressed:text-white max-sm:px-3"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-[clamp(28px,4vw,56px)] grid lg:grid-cols-[1.12fr_1fr_1fr]">
        <Host
          ours
          name="Host.co.in"
          plan={`VPS ${plan.id}`}
          period={period}
          monthly={plan.monthly}
          years={plan.years}
          note={
            free
              ? period > 1
                ? `Your first year is free. After that it’s ${rupees(plan.monthly)} a month, even when you renew.`
                : `Then ${rupees(plan.monthly)} a month, and the price stays the same when you renew.`
              : 'The price stays the same when you renew. The free first year comes with SM-V1.'
          }
          specs={plan.specs}
        >
          <fieldset className="mt-4">
            <legend className="text-[17px] font-semibold">Need more room? Pick a bigger plan.</legend>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {PLANS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={p === plan}
                  onClick={() => setPlan(p)}
                  className="min-h-13 rounded-md border border-white/60 px-1 py-1.5 text-[17px] leading-tight font-bold outline-white transition-colors hover:border-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-[#081a3a]"
                >
                  {p.id}
                  <span className="block text-[15px] font-semibold">{rupees(p.monthly)}<span className="max-sm:hidden"> a month</span></span>
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mt-auto pt-6">
            {less.length > 0 && (
              <p className="mb-4 text-[17px] leading-snug font-semibold">
                Over 3 years: {less.map(([name, saved]) => `${rupees(saved)} less than ${name}`).join(', ')}.
              </p>
            )}
            <Button
              href={whatsappLink(`Hi 1000X, I’d like to start with Host.co.in VPS ${plan.id} hosting for my online store.`)}
              target="_blank"
              rel="noopener"
              className="min-h-14 w-full border-white! bg-white px-5 text-[#154fa6] outline-white hover:bg-[#dbe9fd]"
            >
              <WhatsAppIcon />{free ? 'Get your free year' : `Start with ${plan.id}`}
            </Button>
          </div>
        </Host>
        {OTHERS.map((o) => <Host key={o.name} period={period} {...o} />)}
      </ul>

      <p className="mt-6 max-w-[82ch] border-t border-line pt-4 text-[14px] leading-relaxed text-muted">
        <strong className="font-semibold text-text/85">Notice:</strong>{' '}
        DMS (DMSG Private Limited) is an official partner of Host.co.in. Prices are indicative, exclude applicable taxes (GST), and may change with provider updates or exchange rates. Store speed depends on traffic and media sizes; setup and support may be billed separately.
      </p>
    </section>
  )
}
