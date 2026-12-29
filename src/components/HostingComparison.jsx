import { useState } from 'react'
import Button from './Button.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { whatsappLink } from '../data/site.js'

const HORIZONS = [
  { id: 1, label: 'Year 1' },
  { id: 2, label: '2 years' },
  { id: 3, label: '3 years' },
]

const HOST_TIERS = [
  {
    id: 'SM-V1',
    name: 'VPS SM-V1',
    yr1Free: true,
    monthly: 449,
    specs: [
      ['CPU', '2 vCPU (4th Gen AMD EPYC)'],
      ['RAM', '4 GB DDR5 RAM'],
      ['Storage', '75 GB NVMe SSD'],
      ['Network', '1 TB monthly · 1 Gbps'],
    ],
  },
  {
    id: 'SM-V2',
    name: 'VPS SM-V2',
    yr1Free: false,
    monthly: 699,
    specs: [
      ['CPU', '3 vCPU (4th Gen AMD EPYC)'],
      ['RAM', '8 GB DDR5 RAM'],
      ['Storage', '150 GB NVMe SSD'],
      ['Network', '2 TB monthly · 1 Gbps'],
    ],
  },
  {
    id: 'SM-V3',
    name: 'VPS SM-V3',
    yr1Free: false,
    monthly: 1299,
    specs: [
      ['CPU', '4 vCPU (4th Gen AMD EPYC)'],
      ['RAM', '16 GB DDR5 RAM'],
      ['Storage', '250 GB NVMe SSD'],
      ['Network', '3 TB monthly · 1 Gbps'],
    ],
  },
]

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

function HostCoInLogo() {
  return (
    <span className="inline-flex items-center" aria-label="host.co.in">
      <svg
        viewBox="0 0 184 44"
        className="h-9 w-auto"
        role="img"
        aria-hidden="true"
        fill="none"
      >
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
        {/* Signature host.co.in smile curve under ".co" */}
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

function HostingerLogo() {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="Hostinger">
      <svg
        viewBox="0 0 26 32"
        className="h-8 w-auto shrink-0"
        role="img"
        aria-hidden="true"
        fill="none"
      >
        {/* Official Hostinger geometric H mark */}
        <path d="M18 2L24 5V14.5L18 12.5V2Z" fill="#7c5cff" />
        <path d="M2 18L8 20V30L2 27V18Z" fill="#7c5cff" />
        <path
          d="M2 2L8 5V12.5L24 17.5V30L18 27V20L2 15V2Z"
          fill="#7c5cff"
        />
      </svg>
      <span className="font-display text-[clamp(26px,2.2vw,32px)] leading-none font-extrabold tracking-[-.02em] text-text">
        Hostinger<sup className="ml-0.5 text-[11px] font-bold opacity-70">®</sup>
      </span>
    </span>
  )
}

function AwsLogo() {
  return (
    <span className="inline-flex items-center gap-3" aria-label="AWS Lightsail">
      <svg
        viewBox="0 0 78 40"
        className="h-9 w-auto shrink-0"
        role="img"
        aria-hidden="true"
        fill="none"
      >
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
        {/* Official AWS orange smile arrow */}
        <path
          d="M4 29.5 C22 38.5, 50 38.5, 68 29.5"
          stroke="#FF9900"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M63 26.8 L70.5 28.2 L67.2 34.5"
          stroke="#FF9900"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-6 w-px bg-line" aria-hidden="true" />
      <span className="font-display text-[clamp(22px,1.9vw,26px)] leading-none font-bold text-text">
        Lightsail
      </span>
    </span>
  )
}

/**
 * Interactive server hosting & storage comparison styled natively to 1000X's
 * design system (no off-theme chips; matches Price.jsx cards and tokens).
 */
export default function HostingComparison() {
  const [years, setYears] = useState(1)
  const [tierId, setTierId] = useState('SM-V1')

  const tier = HOST_TIERS.find((t) => t.id === tierId) ?? HOST_TIERS[0]

  const hostTotal = tier.yr1Free ? tier.monthly * 12 * Math.max(0, years - 1) : tier.monthly * 12 * years
  const hostingerTotal = years === 1 ? 9588 : years === 2 ? 19176 : 19176 + 14388
  const awsTotal = 25056 * years

  const saveVsHostinger = Math.max(0, hostingerTotal - hostTotal)
  const saveVsAws = Math.max(0, awsTotal - hostTotal)

  return (
    <section id="hosting" className="wrap pt-[clamp(64px,8vw,120px)]">
      {/* Clean native 1000X heading row (no pill chip) */}
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h2 className="section-title">What store hosting costs</h2>
          <p className="mt-4 max-w-[56ch] text-[19px] leading-snug text-muted">
            Compare hosting and storage prices over 1, 2, or 3 years — for an online store with up to 10,000 products, cash on delivery, and order reports.
          </p>
        </div>

        {/* Clean horizon switcher */}
        <div
          role="tablist"
          aria-label="Compare hosting cost over time"
          className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1"
        >
          {HORIZONS.map((h) => {
            const on = years === h.id
            return (
              <button
                key={h.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setYears(h.id)}
                className={`min-h-10 rounded-full px-4 text-base font-bold whitespace-nowrap transition ${
                  on ? 'bg-action text-white' : 'text-muted hover:text-text'
                }`}
              >
                {h.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Three comparison cards matching Price.jsx */}
      <ul className="mt-[clamp(28px,4vw,52px)] grid gap-4 lg:grid-cols-3 lg:gap-5">
        {/* 1. Recommended: Host.co.in (native bg-brand text-white) */}
        <li className="flex flex-col rounded-lg bg-brand p-[clamp(26px,2.4vw,36px)] text-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center">
              <HostCoInLogo />
            </h3>
            <span className="rounded-full bg-[#ffc933] px-3 py-0.5 text-sm font-extrabold text-[#2b1b00]">
              Our recommendation
            </span>
          </div>
          <p className="mt-1 text-base font-bold text-white/85">{tier.name} · Same price on renewal</p>

          <div className="mt-5 lg:min-h-[120px]">
            {years === 1 && tier.yr1Free ? (
              <>
                <p className="text-[19px] font-bold">Year 1 hosting</p>
                <p className="font-display text-[clamp(64px,5.6vw,84px)] leading-none font-extrabold tracking-[-.04em]">
                  FREE
                </p>
                <p className="mt-1.5 text-[17px] font-bold text-white/90">
                  Year 2 onwards: {rupees(tier.monthly)}/month ({rupees(tier.monthly * 12)}/year)
                </p>
              </>
            ) : (
              <>
                <p className="text-[19px] font-bold">{years === 1 ? 'Year 1 total' : `${years}-year total`}</p>
                <p className="font-display text-[clamp(56px,5vw,76px)] leading-none font-extrabold tracking-[-.04em]">
                  {rupees(hostTotal)}
                </p>
                <p className="mt-1.5 text-[17px] font-bold text-white/90">
                  {tier.yr1Free
                    ? `Year 1 free + ${years - 1} yr at ${rupees(tier.monthly)}/mo`
                    : `${rupees(tier.monthly)}/mo (${rupees(tier.monthly * 12)}/yr)`}
                </p>
              </>
            )}
          </div>

          {/* Specs */}
          <dl className="mt-6 grid gap-2.5 text-[16px]">
            {tier.specs.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 border-b border-white/20 pb-2">
                <dt className="text-white/80">{k}</dt>
                <dd className="text-right font-bold">{v}</dd>
              </div>
            ))}
          </dl>

          {/* Storage / Upgrade tier switcher */}
          <div className="mt-5">
            <p className="text-sm font-bold text-white/85">Upgrade storage &amp; RAM anytime:</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {HOST_TIERS.map((t) => {
                const on = t.id === tierId
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTierId(t.id)}
                    className={`rounded-md border px-2 py-2 text-center text-xs font-extrabold transition ${
                      on
                        ? 'border-white bg-white text-[#081a3a]'
                        : 'border-white/30 bg-white/10 text-white hover:border-white'
                    }`}
                  >
                    <span className="block">{t.id}</span>
                    <span className="block text-[11px] opacity-85">{rupees(t.monthly)}/mo</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-auto pt-6">
            {saveVsHostinger > 0 && (
              <p className="mb-3 text-sm font-bold text-[#ffc933]">
                Save {rupees(saveVsHostinger)} vs Hostinger · Save {rupees(saveVsAws)} vs AWS
              </p>
            )}
            <Button
              href={whatsappLink(`Hi 1000X, I’d like to start with Host.co.in ${tier.name} hosting for my online store.`)}
              target="_blank"
              rel="noopener"
              className="min-h-[56px] w-full bg-[#081a3a] px-6 border-[#081a3a]! text-white hover:bg-[#0f2a58]"
            >
              <WhatsAppIcon />
              Start with {tier.id} {tier.yr1Free ? '(Year 1 free)' : ''}
            </Button>
          </div>
        </li>

        {/* 2. Hostinger KVM 2 (native bg-surface) */}
        <li className="flex flex-col rounded-lg bg-surface p-[clamp(26px,2.4vw,36px)]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center">
              <HostingerLogo />
            </h3>
            <span className="text-base font-bold text-muted">KVM 2</span>
          </div>
          <p className="mt-1 text-base text-muted">24-month upfront promotional rate</p>

          <div className="mt-5 lg:min-h-[120px]">
            <p className="text-[19px] font-bold text-muted">{years === 1 ? 'Year 1 equivalent*' : `${years}-year total*`}</p>
            <p className="font-display text-[clamp(56px,5vw,76px)] leading-none font-extrabold tracking-[-.04em]">
              {rupees(hostingerTotal)}
            </p>
            <p className="mt-1.5 text-[17px] text-muted">₹799/mo promo · renews at ₹1,199/mo</p>
          </div>

          <dl className="mt-6 grid gap-2.5 text-[16px]">
            {[
              ['CPU', '2 vCPU'],
              ['RAM', '8 GB RAM'],
              ['Storage', '100 GB NVMe storage'],
              ['Bandwidth', '8 TB bandwidth'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 border-b border-line pb-2">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right font-bold">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-auto pt-6 text-base leading-normal text-muted">
            Promotional rate requires 24-month upfront billing; renewal is ₹1,199/month (₹14,388/year).
          </p>
        </li>

        {/* 3. AWS Lightsail (native bg-surface) */}
        <li className="flex flex-col rounded-lg bg-surface p-[clamp(26px,2.4vw,36px)]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center text-text">
              <AwsLogo />
            </h3>
            <span className="text-base font-bold text-muted">$24 / mo</span>
          </div>
          <p className="mt-1 text-base text-muted">Billed monthly in USD</p>

          <div className="mt-5 lg:min-h-[120px]">
            <p className="text-[19px] font-bold text-muted">{years === 1 ? 'Approx. Year 1' : `Approx. ${years}-year total`}</p>
            <p className="font-display text-[clamp(56px,5vw,76px)] leading-none font-extrabold tracking-[-.04em]">
              ≈ {rupees(awsTotal)}
            </p>
            <p className="mt-1.5 text-[17px] text-muted">≈ ₹2,088/month at ₹87/USD</p>
          </div>

          <dl className="mt-6 grid gap-2.5 text-[16px]">
            {[
              ['CPU', '2 vCPU'],
              ['RAM', '4 GB RAM'],
              ['Storage', '80 GB SSD'],
              ['Transfer', '5 TB transfer'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 border-b border-line pb-2">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right font-bold">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-auto pt-6 text-base leading-normal text-muted">
            Based on USD $24 plan (≈ ₹87/USD); actual billing varies with exchange rate and applicable taxes.
          </p>
        </li>
      </ul>

      {/* Quiet, understated partner note & disclaimer */}
      <p className="mt-6 max-w-[92ch] text-sm leading-relaxed text-muted">
        DMS (DMSG Private Limited) is an official partner of Host.co.in. Third-party comparison prices are indicative and may change. Host.co.in price and specifications checked against its published VPS SM-V1 listing. Hosting alone does not guarantee performance for 10,000 products; actual capacity depends on traffic, image sizes, and application optimisation. Setup and technical support may be separate.
      </p>
    </section>
  )
}
