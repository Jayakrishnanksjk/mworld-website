import { useState } from 'react'
import Button from './Button.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { whatsappLink } from '../data/site.js'
import ecomWeb from '../assets/work/ecom-web.jpg'
import ecomDeals from '../assets/work/labm-deals.jpg'
import ecomProduct from '../assets/work/labm-product.jpg'
import ecomCategories from '../assets/work/labm-categories.jpg'
import ecomCheckout from '../assets/work/labm-my-deals.jpg'

const appScreens = [
  { id: 'deals', label: 'Live Deals', src: ecomDeals, alt: 'E-commerce mobile app live deals and countdown timers' },
  { id: 'product', label: 'Product & Sizes', src: ecomProduct, alt: 'Product page with pack sizes, savings, and add to cart' },
  { id: 'categories', label: 'Categories', src: ecomCategories, alt: '20-category mobile storefront browser' },
  { id: 'checkout', label: 'Fast Checkout', src: ecomCheckout, alt: 'Instant UPI balance checkout and savings tracker' },
]

const pillars = [
  { icon: 'screen', title: 'Web Storefront + Mobile App', text: 'One shared catalog powering your responsive web store and Android & iOS apps.' },
  { icon: 'card', title: 'UPI, Cards & 0% Commission', text: 'Razorpay, Cashfree, PhonePe UPI, and COD — keep 100% of your sales margins.' },
  { icon: 'users', title: 'Group Shopping & Multi-Shop', text: 'Run regular checkout alongside viral group deals or multi-vendor storefronts.' },
  { icon: 'plug', title: 'WhatsApp, Delivery & Billing Sync', text: 'Auto-send WhatsApp order alerts, dispatch riders, and sync GST invoices.' },
]

/**
 * Dedicated E-Commerce Solution (Web & App) showcase using real, logo-free
 * storefront and mobile app screens.
 */
export default function EcommerceShowcase() {
  const [activeScreen, setActiveScreen] = useState(0)
  const current = appScreens[activeScreen]

  return (
    <section id="ecommerce" className="wrap pt-[clamp(72px,9vw,132px)]">
      <div className="overflow-hidden rounded-[34px] border border-line bg-surface shadow-[0_32px_80px_rgba(4,12,30,.22)]">
        <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:gap-12 lg:p-12">
          {/* Left: E-Commerce Value Prop & CTAs */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/12 px-3.5 py-1 text-xs font-extrabold tracking-widest text-brand uppercase">
              <span className="size-1.5 rounded-full bg-brand" />
              E-Commerce Solution · Web &amp; App
            </span>

            <h2 className="mt-4 text-[clamp(36px,4.4vw,62px)] leading-[.96] tracking-[-0.025em]">
              Your own online store, on <span className="text-brand">web &amp; mobile.</span>
            </h2>

            <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-muted">
              Sell 24/7 with your own branded web storefront and native-feel Android &amp; iOS shopping app — built for fast browsing, instant UPI checkout, and repeat orders.
            </p>

            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {pillars.map((p) => (
                <li key={p.title} className="rounded-2xl border border-line bg-ink/80 p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                      <Icon name={p.icon} className="size-4" />
                    </span>
                    <h3 className="text-base leading-snug">{p.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/solutions/ecommerce" variant="primary" className="min-h-13 px-6 text-base">
                Explore E-Commerce
                <Icon name="arrowRight" className="size-4" />
              </Button>
              <Button
                href={whatsappLink('Hi 1000X, I’d like a live demo of your E-Commerce Web & App solution.')}
                target="_blank"
                rel="noopener"
                className="min-h-13 px-5 text-base"
              >
                <WhatsAppIcon className="size-4 text-[#25d366]" />
                Book live demo
              </Button>
            </div>
          </div>

          {/* Right: Dual-Device Web + App Interactive Showcase */}
          <div className="flex flex-col">
            <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-gradient-to-br from-[#0A1E44] via-[#07142C] to-[#040B19] p-5 pt-7 pb-8 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-brand/25 blur-[90px]"
              />

              {/* Web + Mobile layered stage */}
              <div className="relative mx-auto aspect-[1.28] w-full max-w-[580px]">
                {/* Desktop Web Storefront Window (logo-free cropped view) */}
                <div className="absolute top-0 right-0 w-[86%] overflow-hidden rounded-[16px] border border-white/15 bg-[#08152E] shadow-[0_26px_60px_rgba(0,0,0,.55)]">
                  <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#0D1E3D] px-3">
                    <i className="size-2.5 rounded-full bg-[#F87171]/80" />
                    <i className="size-2.5 rounded-full bg-[#FBBF24]/80" />
                    <i className="size-2.5 rounded-full bg-[#34D399]/80" />
                    <span className="mx-auto rounded-full bg-white/10 px-3 py-0.5 text-[10px] font-bold text-white/75">
                      🔒 yourstore.in
                    </span>
                  </div>
                  <img
                    src={ecomWeb}
                    alt="E-commerce web storefront interface"
                    loading="lazy"
                    className="block aspect-[1280/704] w-full object-cover object-top"
                  />
                </div>

                {/* Overlapping Mobile App Frame */}
                <div className="absolute bottom-0 left-0 w-[35%] overflow-hidden rounded-[clamp(18px,2.2vw,30px)] border-[5px] border-[#040B19] bg-[#040B19] shadow-[0_0_0_1.5px_rgba(163,198,255,.32),0_28px_55px_rgba(0,0,0,.65)] sm:w-[33%]">
                  <img
                    key={current.id}
                    src={current.src}
                    alt={current.alt}
                    loading="lazy"
                    className="block aspect-[540/1133] w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Interactive App Screen Switcher */}
              <div
                role="tablist"
                aria-label="Preview mobile app screens"
                className="relative mt-6 flex flex-wrap items-center justify-center gap-2"
              >
                {appScreens.map((s, i) => {
                  const on = i === activeScreen
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setActiveScreen(i)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition ${
                        on
                          ? 'border-brand bg-brand text-white shadow-[0_6px_18px_rgba(47,128,237,.35)]'
                          : 'border-white/15 bg-white/6 text-white/75 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
