import { useState } from 'react'
import { Icon, WhatsAppIcon } from './Icons.jsx'

/**
 * Interactive ₹1 Group Shopping demo inspired by Labm (Laabham):
 * visitors can click "Join for ₹1" to watch the group fill and unlock.
 */
export function GroupShoppingDemo({ compact = false }) {
  const [joined, setJoined] = useState(17)
  const target = 20
  const unlocked = joined >= target
  const pct = Math.min(100, Math.round((joined / target) * 100))

  return (
    <div className={`rounded-[24px] border border-line bg-ink text-text shadow-[0_24px_60px_rgba(4,12,30,.28)] ${compact ? 'p-5' : 'p-6 sm:p-7'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f59e0b]/18 px-3 py-1 text-sm font-bold text-[#f59e0b]">
          <Icon name="spark" className="size-4" />
          Live Group Deal
        </span>
        <span className="rounded-full border border-line bg-surface px-3 py-1 text-sm font-bold tabular-nums text-muted">
          Ends in 02:14:38
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-surface p-4">
        <div>
          <p className="text-sm font-bold text-muted">Wholesale Family Pack · 5 kg</p>
          <p className="mt-0.5 font-display text-2xl font-extrabold leading-tight">Farm-Fresh Basmati &amp; Spices</p>
          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="font-display text-3xl font-extrabold text-brand">₹499</span>
            <s className="text-base font-bold text-muted">₹899 MRP</s>
            <span className="rounded-md bg-[#10b981]/18 px-2 py-0.5 text-xs font-extrabold text-[#10b981]">44% OFF</span>
          </div>
        </div>
        <div className="hidden size-16 shrink-0 place-items-center rounded-2xl bg-brand/15 text-brand sm:grid">
          <Icon name="users" className="size-8" />
        </div>
      </div>

      {/* Live group fill progress */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-sm font-bold">
          <span>
            {unlocked ? (
              <span className="text-[#10b981]">Group filled! Wholesale price unlocked</span>
            ) : (
              <>
                <span className="text-brand">{joined}</span> of {target} shoppers joined
              </>
            )}
          </span>
          <span className="text-muted">{unlocked ? '100%' : `${target - joined} left`}</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-surface">
          <div
            style={{ width: `${pct}%` }}
            className={`h-full rounded-full transition-all duration-500 ${unlocked ? 'bg-[#10b981]' : 'bg-gradient-to-r from-brand to-[#f59e0b]'}`}
          />
        </div>
      </div>

      {/* Interactive controls */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        {!unlocked ? (
          <button
            type="button"
            onClick={() => setJoined((c) => Math.min(target, c + 1))}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-action px-4 text-base font-bold text-white transition hover:bg-action-deep active:scale-97"
          >
            Join for ₹1 (Try demo)
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setJoined(17)}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#10b981] px-4 text-base font-bold text-[#042117] transition hover:opacity-90"
          >
            <Icon name="check" className="size-4" />
            Pay ₹498 Balance · Reset Demo
          </button>
        )}
        <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-sm font-bold text-text">
          <WhatsAppIcon className="size-4 text-[#25d366]" />
          Share to fill
        </span>
      </div>

      <p className="mt-4 flex items-center gap-2 rounded-xl border border-line bg-surface/70 px-3.5 py-2.5 text-xs font-semibold text-muted">
        <Icon name="check" className="size-4 shrink-0 text-[#10b981]" />
        Zero risk: if the group doesn’t fill in time, ₹1 auto-refunds to your wallet.
      </p>
    </div>
  )
}

/** Visual Multi-Shop marketplace hub mockup. */
export function MultiShopIllustration() {
  const shops = [
    { name: 'Fresh Mart', tag: 'Grocery · 0.8 km', orders: '42 orders', split: '₹18,400' },
    { name: 'Spice House', tag: 'Bakery · 1.2 km', orders: '29 orders', split: '₹11,250' },
    { name: 'City Pharma', tag: 'Health · 1.5 km', orders: '18 orders', split: '₹7,890' },
  ]
  return (
    <div className="rounded-[24px] border border-line bg-ink p-6 text-text shadow-[0_24px_60px_rgba(4,12,30,.28)]">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8b5cf6]/18 px-3 py-1 text-sm font-bold text-[#8b5cf6]">
          <Icon name="store" className="size-4" />
          Multi-Shop Super Admin
        </span>
        <span className="text-xs font-bold text-[#10b981]">● Auto Split Payouts On</span>
      </div>

      <div className="mt-4 grid gap-2.5">
        {shops.map((s) => (
          <div key={s.name} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3">
            <div>
              <p className="font-bold leading-tight">{s.name}</p>
              <p className="text-xs text-muted">{s.tag}</p>
            </div>
            <div className="text-right">
              <p className="font-display text-lg font-extrabold text-brand">{s.split}</p>
              <p className="text-xs font-semibold text-muted">{s.orders}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-brand/15 px-3.5 py-2.5">
          <p className="text-xs font-bold text-muted">Settlement Engine</p>
          <p className="mt-0.5 text-sm font-extrabold">Razorpay Route · Instant</p>
        </div>
        <div className="rounded-xl bg-surface px-3.5 py-2.5">
          <p className="text-xs font-bold text-muted">Discovery</p>
          <p className="mt-0.5 text-sm font-extrabold">Pin-code &amp; GPS Radius</p>
        </div>
      </div>
    </div>
  )
}

/** Live Delivery Partner App mockup with route SVG, OTP, and COD ledger. */
export function DeliveryAppIllustration() {
  return (
    <div className="rounded-[24px] border border-line bg-ink p-6 text-text shadow-[0_24px_60px_rgba(4,12,30,.28)]">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ec4899]/18 px-3 py-1 text-sm font-bold text-[#ec4899]">
          <Icon name="truck" className="size-4" />
          Rider App · Live GPS
        </span>
        <span className="rounded-full bg-[#10b981]/18 px-2.5 py-0.5 text-xs font-extrabold text-[#10b981]">
          Online · Shift Active
        </span>
      </div>

      {/* Stylized SVG map & route */}
      <div className="relative mt-4 overflow-hidden rounded-2xl border border-line bg-surface p-4">
        <svg viewBox="0 0 360 130" className="h-32 w-full" aria-hidden="true">
          <defs>
            <pattern id="grid-map" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.09" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="360" height="130" fill="url(#grid-map)" />
          <path d="M 38 96 C 95 96, 125 32, 195 52 S 275 95, 322 36" fill="none" stroke="#2F80ED" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 6" />
          <circle cx="38" cy="96" r="10" fill="#2F80ED" />
          <circle cx="38" cy="96" r="4" fill="#ffffff" />
          <circle cx="195" cy="52" r="11" fill="#ec4899" />
          <circle cx="195" cy="52" r="4" fill="#ffffff" />
          <circle cx="322" cy="36" r="10" fill="#10b981" />
          <circle cx="322" cy="36" r="4" fill="#ffffff" />
        </svg>
        <div className="mt-2 flex items-center justify-between text-xs font-bold text-muted">
          <span>Pickup: Supreme Mart</span>
          <span className="text-brand">ETA 6 mins · 1.4 km</span>
          <span>Drop: Kakkanad</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-surface p-2.5">
          <p className="text-[11px] font-bold text-muted">Proof of Delivery</p>
          <p className="mt-0.5 text-sm font-extrabold">OTP 4829</p>
        </div>
        <div className="rounded-xl bg-surface p-2.5">
          <p className="text-[11px] font-bold text-muted">COD Ledger</p>
          <p className="mt-0.5 text-sm font-extrabold">₹1,240</p>
        </div>
        <div className="rounded-xl bg-surface p-2.5">
          <p className="text-[11px] font-bold text-muted">Rider Earnings</p>
          <p className="mt-0.5 text-sm font-extrabold text-[#10b981]">₹860 today</p>
        </div>
      </div>
    </div>
  )
}

/** TallyPrime, Payment Gateway, WhatsApp & API live architecture flow. */
export function IntegrationsIllustration() {
  const nodes = [
    { icon: 'card', title: 'Payment Gateway', sub: 'UPI · Razorpay · Cashfree · Split', color: 'text-brand' },
    { icon: 'chat', title: 'WhatsApp Business API', sub: 'Order alert · Tracking · PDF Invoice', color: 'text-[#25d366]' },
    { icon: 'receipt', title: 'TallyPrime & Billing Sync', sub: '2-way GST Vouchers · Live Stock · HSN', color: 'text-[#f59e0b]' },
    { icon: 'plug', title: 'Custom REST & Logistics APIs', sub: 'Shiprocket · Delhivery · ERP · Webhooks', color: 'text-[#8b5cf6]' },
  ]
  return (
    <div className="rounded-[24px] border border-line bg-ink p-6 text-text shadow-[0_24px_60px_rgba(4,12,30,.28)]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/15 px-3 py-1 text-sm font-bold text-brand">
          <Icon name="plug" className="size-4" />
          Live Business Sync Pipeline
        </span>
        <span className="text-xs font-bold text-[#10b981]">● 2-Way Active</span>
      </div>

      <div className="mt-4 grid gap-2.5">
        {nodes.map((n, i) => (
          <div key={n.title} className="relative flex items-center gap-3.5 rounded-2xl border border-line bg-surface px-4 py-3">
            <span className={`grid size-10 shrink-0 place-items-center rounded-xl bg-ink ${n.color}`}>
              <Icon name={n.icon} className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold leading-tight">{n.title}</p>
              <p className="truncate text-xs text-muted">{n.sub}</p>
            </div>
            <span className="rounded-full bg-[#10b981]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[#10b981]">
              {i === 2 ? 'Synced' : 'Live'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Performance, Responsive & Technical SEO showcase card. */
export function WebsitePerformanceIllustration() {
  const scores = [
    { label: 'Performance', val: 99 },
    { label: 'SEO', val: 100 },
    { label: 'Accessibility', val: 100 },
    { label: 'Best Practices', val: 100 },
  ]
  return (
    <div className="rounded-[24px] border border-line bg-ink p-6 text-text shadow-[0_24px_60px_rgba(4,12,30,.28)]">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/15 px-3 py-1 text-sm font-bold text-brand">
          <Icon name="bolt" className="size-4" />
          Core Web Vitals &amp; SEO
        </span>
        <span className="text-xs font-bold text-muted">Mobile + Desktop</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {scores.map((s) => (
          <div key={s.label} className="flex flex-col items-center rounded-2xl bg-surface px-2 py-3.5 text-center">
            <div className="grid size-14 place-items-center rounded-full border-4 border-[#10b981] font-display text-2xl font-extrabold text-[#10b981]">
              {s.val}
            </div>
            <span className="mt-2 text-xs font-bold text-muted">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-line bg-surface p-3.5 text-xs">
        <p className="font-bold text-brand">google.com · Structured Rich Result</p>
        <p className="mt-1 font-bold text-text">Your Brand — Fast Online Store &amp; Local Services</p>
        <p className="mt-0.5 text-muted">Schema markup, XML sitemap, Open Graph cards &amp; built-in SEO blog included.</p>
      </div>
    </div>
  )
}

/** E-Commerce checkout + WhatsApp receipt mockup. */
export function EcommerceIllustration() {
  return (
    <div className="rounded-[24px] border border-line bg-ink p-6 text-text shadow-[0_24px_60px_rgba(4,12,30,.28)]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10b981]/18 px-3 py-1 text-sm font-bold text-[#10b981]">
          <Icon name="card" className="size-4" />
          1-Tap UPI Checkout
        </span>
        <span className="text-xs font-bold text-muted">0% Commission</span>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between rounded-2xl bg-surface px-4 py-3">
          <div>
            <p className="font-bold">Cart · 4 items</p>
            <p className="text-xs text-muted">Coupon ONAM20 applied · GST included</p>
          </div>
          <p className="font-display text-2xl font-extrabold text-brand">₹1,420</p>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
          <div className="rounded-xl border border-brand bg-brand/15 py-2.5 text-brand">GPay / UPI</div>
          <div className="rounded-xl border border-line bg-surface py-2.5 text-muted">Razorpay</div>
          <div className="rounded-xl border border-line bg-surface py-2.5 text-muted">Cash on Delivery</div>
        </div>

        <div className="flex items-center gap-2.5 rounded-2xl border border-[#25d366]/35 bg-[#25d366]/10 px-4 py-3 text-xs font-semibold">
          <WhatsAppIcon className="size-5 shrink-0 text-[#25d366]" />
          <span>WhatsApp alert &amp; TallyPrime GST Invoice #INV-4092 sent automatically.</span>
        </div>
      </div>
    </div>
  )
}

/** Mobile app showcase mockup. */
export function MobileAppIllustration() {
  return (
    <div className="rounded-[24px] border border-line bg-ink p-6 text-text shadow-[0_24px_60px_rgba(4,12,30,.28)]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#06b6d4]/18 px-3 py-1 text-sm font-bold text-[#06b6d4]">
          <Icon name="screen" className="size-4" />
          Android &amp; iOS Apps
        </span>
        <span className="text-xs font-bold text-muted">Play Store · App Store</span>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-2xl bg-surface p-4">
          <p className="text-xs font-bold text-brand">Push Campaign</p>
          <p className="mt-1 font-bold leading-snug">“Fresh stock just landed — 20% off today”</p>
          <p className="mt-2 text-xs text-muted">Direct home-screen re-engagement</p>
        </div>
        <div className="rounded-2xl bg-surface p-4">
          <p className="text-xs font-bold text-[#10b981]">Shared Cloud API</p>
          <p className="mt-1 font-bold leading-snug">Website + App + Tally in sync</p>
          <p className="mt-2 text-xs text-muted">One catalog, zero duplicate work</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-muted">
        <span className="rounded-full border border-line bg-surface px-3 py-1">OTP / WhatsApp Login</span>
        <span className="rounded-full border border-line bg-surface px-3 py-1">Offline Capable</span>
        <span className="rounded-full border border-line bg-surface px-3 py-1">60 fps Smooth UI</span>
      </div>
    </div>
  )
}

export default function SolutionIllustration({ type }) {
  switch (type) {
    case 'group-shopping':
      return <GroupShoppingDemo />
    case 'multi-shop':
      return <MultiShopIllustration />
    case 'delivery-app':
      return <DeliveryAppIllustration />
    case 'integrations':
      return <IntegrationsIllustration />
    case 'ecommerce':
      return <EcommerceIllustration />
    case 'mobile-app':
      return <MobileAppIllustration />
    default:
      return <WebsitePerformanceIllustration />
  }
}
