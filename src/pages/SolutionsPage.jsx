import Button from '../components/Button.jsx'
import SolutionsGrid from '../components/SolutionsGrid.jsx'
import UniqueSuite from '../components/UniqueSuite.jsx'
import Services from '../components/Services.jsx'
import PerformanceSEO from '../components/PerformanceSEO.jsx'
import Reasons from '../components/Reasons.jsx'
import Quote from '../components/Quote.jsx'
import { Icon } from '../components/Icons.jsx'
import { usePageMeta } from '../hooks/useRouter.jsx'

export default function SolutionsPage() {
  usePageMeta(
    'Solutions — Websites, Apps, Group Shopping, Multi-Shop & Integrations | 1000X',
    'Explore 1000X solutions: SEO-enabled websites, e-commerce stores, Group Shopping, Multi-Shop marketplaces, Delivery Partner apps, Payment Gateways, WhatsApp API & billing integrations.',
  )

  return (
    <>
      <section className="border-b border-line bg-surface/65 py-14 lg:py-20">
        <div className="wrap">
          <p className="text-sm font-extrabold tracking-widest text-brand uppercase">Solutions &amp; Capabilities</p>
          <h1 className="section-title mt-3 max-w-[16ch]">Digital products engineered to sell &amp; automate</h1>
          <p className="mt-5 max-w-[54ch] text-xl text-muted">
            From 7-day business websites and high-converting online stores to Group Shopping, Multi-Shop marketplaces, Delivery Partner apps, and seamless billing &amp; API sync.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/quote" variant="primary">
              Start your project
              <Icon name="arrowRight" className="size-5" />
            </Button>
            <Button href="/pricing">View pricing</Button>
          </div>
        </div>
      </section>

      <SolutionsGrid />
      <UniqueSuite />
      <Services />
      <PerformanceSEO />
      <Reasons />
      <Quote />
    </>
  )
}
