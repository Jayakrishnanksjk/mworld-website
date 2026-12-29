import { useState } from 'react'
import ecomDeals from '../assets/work/labm-deals.webp'
import ecomProduct from '../assets/work/labm-product.webp'
import ecomCategories from '../assets/work/labm-categories.webp'
import ecomCheckout from '../assets/work/labm-my-deals.webp'

const screens = [
  { title: 'Browse by category', text: 'Shoppers find the right shelf from pictures, without typing.', src: ecomCategories, alt: 'App screen with product categories shown as pictures' },
  { title: 'Choose a size', text: 'Pack sizes, prices and savings sit on one screen, above the button.', src: ecomProduct, alt: 'App screen of one product with pack sizes and an add button' },
  { title: 'Buy together for less', text: 'Group deals show how many people have joined and how long is left.', src: ecomDeals, alt: 'App screen of group deals with countdown timers' },
  { title: 'Follow every order', text: 'Customers see what they’ve bought, saved and paid without calling you.', src: ecomCheckout, alt: 'App screen with a shopper’s deals and savings' },
]

/** Screens from a store app. Choosing a line shows that screen. */
export default function EcommerceShowcase() {
  const [on, setOn] = useState(0)

  return (
    <section className="mt-[clamp(72px,9vw,136px)] overflow-clip bg-foot text-white">
      <div className="wrap grid gap-x-[clamp(32px,6vw,96px)] gap-y-10 pt-[clamp(56px,7vw,104px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,.7fr)]">
        <div className="lg:pb-[clamp(56px,7vw,104px)]">
          <h2 className="section-title max-w-[12ch]">What your customers will use</h2>
          <ul className="mt-[clamp(28px,3.4vw,48px)] border-t border-white/20">
            {screens.map((s, i) => (
              <li key={s.title} className="border-b border-white/20">
                <button type="button" aria-pressed={on === i} onClick={() => setOn(i)} className={`block w-full py-5 text-left outline-white transition-opacity ${on === i ? '' : 'opacity-75 hover:opacity-100'}`}>
                  <span className="block font-display text-[clamp(26px,2.4vw,35px)] leading-tight font-extrabold tracking-[-.02em]">{s.title}</span>
                  <span className="mt-1 block text-[19px] leading-snug text-foot-muted">{s.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto h-[min(118vw,560px)] w-full max-w-[340px] self-end lg:h-full lg:min-h-[560px]">
          <img key={on} src={screens[on].src} alt={screens[on].alt} width="540" height="1133" loading="lazy" className="appear absolute top-0 left-0 h-auto w-full rounded-t-[36px] border-x-7 border-t-7 border-[#2a3a5c]" />
        </div>
      </div>
    </section>
  )
}
