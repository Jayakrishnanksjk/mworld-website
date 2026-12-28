import Button from './Button.jsx'
import { Icon } from './Icons.jsx'
import { WebsitePerformanceIllustration } from './SolutionIllustration.jsx'
import { integrationEcosystem } from '../data/solutions.js'

const pillars = [
  { icon: 'bolt', title: '95+ Speed & Core Web Vitals', text: 'Lightweight, modern architecture that opens fast on 4G mobile data and keeps bounce rates low.' },
  { icon: 'search', title: 'Technical SEO & Local Search', text: 'Structured JSON-LD schema, clean URLs, sitemaps, Open Graph cards, and fast indexing on Google.' },
  { icon: 'screen', title: 'Responsive on Every Screen', text: 'Tested across budget Android phones, iPhones, tablets, and widescreen desktops.' },
  { icon: 'pen', title: 'Built-In SEO Blog Engine', text: 'Publish guides, product launches, and festival offers to win organic search traffic year-round.' },
]

/** Highlights performance, SEO, responsiveness, blogs, and the full integration ecosystem. */
export default function PerformanceSEO() {
  return (
    <section className="wrap pt-[clamp(64px,8vw,120px)]">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-14">
        <div>
          <p className="text-sm font-extrabold tracking-widest text-brand uppercase">Engineered for results</p>
          <h2 className="section-title mt-3">Fast, responsive &amp; SEO-enabled by default</h2>
          <p className="mt-4 max-w-[46ch] text-lg text-muted">
            Great design only works if customers find you on Google and pages load in under a second. Every 1000X build ships with technical SEO, mobile responsiveness, and a built-in blog.
          </p>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {pillars.map((p) => (
              <li key={p.title} className="rounded-2xl border border-line bg-surface p-5">
                <Icon name={p.icon} className="size-7 text-brand" />
                <h3 className="mt-3 text-xl leading-snug">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/quote?topic=Business%20website" variant="primary">
              Request free speed &amp; SEO plan
              <Icon name="arrowRight" className="size-5" />
            </Button>
            <Button href="/solutions/integrations">View all integrations</Button>
          </div>
        </div>

        <div className="grid gap-5">
          <WebsitePerformanceIllustration />

          <div className="rounded-[24px] border border-line bg-surface p-6">
            <h3 className="text-xl">Connected to the tools you already trust</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {integrationEcosystem.map((grp) => (
                <div key={grp.group}>
                  <p className="text-xs font-extrabold tracking-wider text-brand uppercase">{grp.group}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {grp.items.map((item) => (
                      <span key={item} className="rounded-full border border-line bg-ink px-2.5 py-1 text-xs font-semibold text-muted">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
