import { lazy, Suspense } from 'react'
import OfferBar from './components/OfferBar.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ClientStrip from './components/ClientStrip.jsx'
import SolutionsGrid from './components/SolutionsGrid.jsx'
import UniqueSuite from './components/UniqueSuite.jsx'
import Work from './components/Work.jsx'
import PerformanceSEO from './components/PerformanceSEO.jsx'
import Reasons from './components/Reasons.jsx'
import Testimonials from './components/Testimonials.jsx'
import Price from './components/Price.jsx'
import Services from './components/Services.jsx'
import BlogPreview from './components/BlogPreview.jsx'
import Steps from './components/Steps.jsx'
import Questions from './components/Questions.jsx'
import Quote from './components/Quote.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import { RouterProvider, usePageMeta, useRouter } from './hooks/useRouter.jsx'

const SolutionsPage = lazy(() => import('./pages/SolutionsPage.jsx'))
const SolutionDetailPage = lazy(() => import('./pages/SolutionDetailPage.jsx'))
const WorkPage = lazy(() => import('./pages/WorkPage.jsx'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage.jsx'))
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage.jsx'))
const LegalPage = lazy(() => import('./pages/LegalPage.jsx'))

function HomePage() {
  usePageMeta(
    '1000X — Websites, Mobile Apps, E-Commerce & Custom Integrations',
    '1000X designs and builds fast, SEO-enabled websites, Android & iOS apps, e-commerce stores, Group Shopping, Multi-Shop marketplaces, Delivery Partner apps, WhatsApp & billing system integrations.',
  )
  return (
    <>
      <Hero />
      <ClientStrip />
      <SolutionsGrid />
      <UniqueSuite />
      <Work />
      <PerformanceSEO />
      <Reasons />
      <Testimonials />
      <Price />
      <Services />
      <BlogPreview />
      <Steps />
      <Questions />
      <Quote />
    </>
  )
}

function PricingPage() {
  usePageMeta(
    'Pricing — Websites from ₹4,999, E-Commerce & Custom Apps | 1000X',
    'Transparent pricing for business websites, e-commerce stores with payment gateway & billing sync, mobile apps, Group Shopping, Multi-Shop, and Delivery Partner apps.',
  )
  return (
    <>
      <Price />
      <Steps />
      <Questions />
      <Quote />
    </>
  )
}

function QuotePage() {
  usePageMeta(
    'Get a Quote — Start Your Website, App or Commerce Project | 1000X',
    'Tell 1000X what you want to build — website, e-commerce, mobile app, Group Shopping, Multi-Shop, Delivery App, or billing & API integrations — and get a clear quote on WhatsApp or email.',
  )
  return <Quote />
}

function Pages() {
  const { pathname } = useRouter()

  if (pathname === '/solutions' || pathname === '/services') {
    return <SolutionsPage />
  }
  if (pathname.startsWith('/solutions/')) {
    return <SolutionDetailPage slug={pathname.slice('/solutions/'.length)} />
  }
  if (pathname === '/work') {
    return <WorkPage />
  }
  if (pathname.startsWith('/work/')) {
    return <ProjectDetailPage slug={pathname.slice('/work/'.length)} />
  }
  if (pathname === '/blog') {
    return <BlogPage />
  }
  if (pathname.startsWith('/blog/')) {
    return <BlogPostPage slug={pathname.slice('/blog/'.length)} />
  }
  if (pathname === '/pricing') {
    return <PricingPage />
  }
  if (pathname === '/quote') {
    return <QuotePage />
  }
  if (pathname === '/privacy') {
    return <LegalPage type="privacy" />
  }
  if (pathname === '/terms') {
    return <LegalPage type="terms" />
  }
  if (pathname === '/refund') {
    return <LegalPage type="refund" />
  }

  return <HomePage />
}

export default function App() {
  useSmoothScroll()

  return (
    <RouterProvider>
      <OfferBar />
      <Header />
      <main>
        <Suspense fallback={<div className="wrap py-24 text-center text-muted font-bold">Loading…</div>}>
          <Pages />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </RouterProvider>
  )
}
