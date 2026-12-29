import { lazy, Suspense } from 'react'
import OfferBar from './components/OfferBar.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Builds from './components/Builds.jsx'
import EcommerceShowcase from './components/EcommerceShowcase.jsx'
import Extras from './components/Extras.jsx'
import Work from './components/Work.jsx'
import Reviews from './components/Reviews.jsx'
import Price from './components/Price.jsx'
import Steps from './components/Steps.jsx'
import Questions from './components/Questions.jsx'
import Quote from './components/Quote.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import { price, readyIn } from './data/offer.js'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import { RouterProvider, usePageMeta, useRouter } from './hooks/useRouter.jsx'

const SolutionsPage = lazy(() => import('./pages/SolutionsPage.jsx'))
const SolutionDetailPage = lazy(() => import('./pages/SolutionDetailPage.jsx'))
const WorkPage = lazy(() => import('./pages/WorkPage.jsx'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage.jsx'))
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))
const LegalPage = lazy(() => import('./pages/LegalPage.jsx'))

function HomePage() {
  usePageMeta('1000X: websites and apps that bring you customers', '1000X designs and builds websites, online stores and mobile apps in Kerala. See our work, prices and what you get.')
  return (
    <>
      <Hero />
      <Work />
      <EcommerceShowcase />
      <Builds title="What we build" />
      <Extras />
      <Reviews />
      <Price compact />
      <Quote />
    </>
  )
}

function PricingPage() {
  usePageMeta(`Websites from ${price} | 1000X`, `A business website from ${price} plus GST, ready in ${readyIn}, with hosting, a blog and support.`)
  return (
    <>
      <h1 className="sr-only">Pricing</h1>
      <Price />
      <div className="h-[clamp(64px,8vw,120px)]" />
      <Steps />
      <Questions />
      <Quote />
    </>
  )
}

function QuotePage() {
  usePageMeta('Get a quote | 1000X', 'Tell us what you want to build and we’ll reply with a price and a plan.')
  return (
    <>
      <h1 className="sr-only">Get a quote</h1>
      <Quote />
    </>
  )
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

  if (pathname === '/') {
    return <HomePage />
  }

  return <NotFoundPage />
}

export default function App() {
  useSmoothScroll()

  return (
    <RouterProvider>
      <OfferBar />
      <Header />
      <main>
        <Suspense fallback={<div className="min-h-svh" />}>
          <Pages />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </RouterProvider>
  )
}
