import { useState } from 'react'
import Button from './Button.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { whatsappLink } from '../data/site.js'

// 0 shows the price for one month.
const PERIODS = [[0, 'Monthly'], [1, '1 year'], [2, '2 years'], [3, '3 years']]
const rupees = (n) => (n ? `₹${n.toLocaleString('en-IN')}` : 'Free')
const sum = (years, n) => years.slice(0, n).reduce((a, b) => a + b, 0)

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

  return (
    <li className={`flex flex-col px-[clamp(20px,2.4vw,36px)] py-[clamp(26px,2.6vw,40px)] ${ours ? 'rounded-lg bg-action text-white' : 'max-lg:border-b max-lg:border-line lg:border-y lg:border-r lg:border-line lg:last:rounded-r-lg'}`}>
      <h3 className="text-[clamp(28px,2.4vw,35px)]">{name}</h3>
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
          <div key={i} className={`rounded-md border px-2.5 py-2 leading-tight ${cost ? line : 'border-[#ffc933] bg-[#ffc933] text-[#081a3a]'}`}>
            <dt className={`text-[15px] ${cost ? quiet : 'font-semibold'}`}>Year {i + 1}</dt>
            <dd className="text-[19px] font-bold">{rupees(cost)}</dd>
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
          <p className="mt-5 max-w-[46ch] text-[19px] leading-normal text-muted">For an online store with up to 10,000 products. We recommend Host.co.in.</p>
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

      <p className="mt-6 max-w-[78ch] text-[16px] leading-relaxed text-muted">
        We’re an official partner of Host.co.in. Other companies’ prices are approximate and may change, and taxes may be added. Setup and support may cost extra. How fast your store runs also depends on your visitors and picture sizes.
      </p>
    </section>
  )
}
