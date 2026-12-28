import Button from './Button.jsx'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import { price, readyIn } from '../data/offer.js'
import { whatsappLink } from '../data/site.js'
import regentWeb from '../assets/work/regent-web.jpg'

function Tile({ title, text, className, muted = '', children }) {
  return (
    <li className={`flex min-h-[380px] flex-col overflow-clip rounded-[28px] ${className}`}>
      <div className="px-7 pt-7 lg:px-9 lg:pt-9">
        <h3 className="text-[clamp(28px,2.6vw,38px)]">{title}</h3>
        <p className={`mt-3 max-w-[38ch] leading-normal ${muted || 'text-lg'}`}>{text}</p>
      </div>
      <div aria-hidden="true" className="relative mt-8 flex-1">{children}</div>
    </li>
  )
}

const bubble = 'w-fit max-w-[88%] rounded-[20px] px-4.5 py-3 text-[17px] leading-snug font-semibold'

/** Four plain reasons, each with a small picture of what it means for the owner, plus a launch CTA. */
export default function Reasons() {
  return (
    <section className="wrap pt-[clamp(64px,8vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-extrabold tracking-widest text-brand uppercase">Why go digital now</p>
          <h2 className="section-title mt-3 max-w-[15ch]">Why your business needs a website</h2>
        </div>
        <Button href="/quote?topic=Business%20website" variant="primary">
          Launch from {price} in {readyIn}
          <Icon name="arrowRight" className="size-4" />
        </Button>
      </div>

      <ul className="mt-[clamp(28px,4vw,56px)] grid gap-4 lg:grid-cols-12 lg:gap-5">
        <Tile title="People trust you sooner" text="Before they call, customers look you up. A proper website shows who you are and what you do." className="bg-brand text-white lg:col-span-7" muted="text-[19px] font-bold">
          <div className="absolute top-0 right-0 left-7 overflow-clip rounded-tl-2xl bg-[#DDE3E8] shadow-[0_24px_50px_rgba(8,26,58,.35)] sm:left-[24%]">
            <div className="flex h-7 items-center gap-1.5 px-4">{[0, 1, 2].map((i) => <i key={i} className="size-2 rounded-full bg-[#9FB0BF]" />)}</div>
            <img src={regentWeb} alt="" width="1280" height="800" loading="lazy" className="block w-full" />
          </div>
        </Tile>
        <Tile title="More people can reach you" text="One tap to call, message or find your shop on the map." className="bg-surface lg:col-span-5" muted="text-lg text-muted">
          <div className="grid gap-3 px-7 pb-8 lg:px-9">
            <p className={`${bubble} rounded-bl-md bg-ink`}>Hi, I saw your website. Are you open on Sunday?</p>
            <p className={`${bubble} justify-self-end rounded-br-md bg-action text-white`}>Yes, from 9 in the morning</p>
            <p className={`${bubble} rounded-bl-md bg-ink`}>Great, I’ll come by</p>
          </div>
        </Tile>
        <Tile title="It works while you sleep" text="Your prices, photos and address are there at any hour, even when the shop is shut." className="bg-foot text-white lg:col-span-5" muted="text-lg text-foot-muted">
          <div className="absolute inset-x-7 bottom-8 lg:inset-x-9">
            <p className="font-display text-[clamp(72px,8vw,116px)] leading-none font-extrabold tracking-[-.03em]">2:14 am</p>
            <p className="mt-5 flex items-center gap-3 rounded-2xl bg-white/12 px-4.5 py-3.5 text-[17px] leading-snug font-semibold">
              <i className="size-3 shrink-0 rounded-full bg-[#25d366]" />New message from your website
            </p>
          </div>
        </Tile>
        <Tile title="Your offers go out the same day" text="Festival price, new stock or changed timings: put it on your website and share the link." className="bg-surface lg:col-span-7" muted="text-lg text-muted">
          <div className="absolute inset-x-7 top-0 bottom-0 overflow-clip rounded-t-2xl border border-b-0 border-line bg-ink lg:inset-x-9">
            <div className="flex items-center justify-between px-5 py-3.5 text-[15px] font-bold"><span>Your shop</span><span className="hidden gap-5 text-muted sm:flex"><span>Products</span><span>Offers</span><span>Find us</span></span></div>
            <div className="mx-3 flex items-end justify-between gap-4 rounded-xl bg-[#FFC933] px-5 py-6 text-[#2B1B00] sm:px-7">
              <p className="font-display text-[clamp(30px,3.4vw,50px)] leading-[.95] font-extrabold tracking-[-.02em]">Onam sale,<br />20% off</p>
              <p className="rounded-full bg-[#2B1B00] px-4 py-2 text-[15px] font-bold whitespace-nowrap text-white">This week</p>
            </div>
          </div>
        </Tile>
      </ul>

      {/* Bottom CTA bar */}
      <div className="mt-6 flex flex-col justify-between gap-4 rounded-[24px] border border-line bg-surface p-6 sm:flex-row sm:items-center sm:px-8">
        <p className="text-lg font-bold">
          Ready to turn searches into WhatsApp enquiries? <span className="text-brand">Go live in {readyIn}.</span>
        </p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button
            href={whatsappLink(`Hi 1000X, I want to launch my business website from ${price}.`)}
            target="_blank"
            rel="noopener"
            variant="primary"
            className="min-h-12 px-5 text-base"
          >
            <WhatsAppIcon className="size-4" />
            Start on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}
