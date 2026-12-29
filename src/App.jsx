import { lazy, Suspense, useDeferredValue } from 'react'
import OfferBar from './components/OfferBar.jsx'
import Header from './components/Header.jsx'
import Featured from './components/Featured.jsx'
import Promises from './components/Promises.jsx'
import ServiceList from './components/ServiceList.jsx'
import Situations from './components/Situations.jsx'
import Hero from './components/Hero.jsx'
import Reviews from './components/Reviews.jsx'
import Price from './components/Price.jsx'
import Steps from './components/Steps.jsx'
import Questions from './components/Questions.jsx'
import Quote from './components/Quote.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import { process } from './data/home.js'
import { homeQuestions, price, readyIn } from './data/offer.js'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import { RouterProvider, usePageMeta, useRouter } from './hooks/useRouter.jsx'

const SolutionsPage = lazy(() => import('./pages/SolutionsPage.jsx'))
const SolutionDetailPage = lazy(() => import('./pages/SolutionDetailPage.jsx'))
const WorkPage = lazy(() => import('./pages/WorkPage.jsx'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage.jsx'))
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))
const TemplatesPage = lazy(() => import('./pages/TemplatesPage.jsx'))
const BookPage = lazy(() => import('./pages/BookPage.jsx'))
const LegalPage = lazy(() => import('./pages/LegalPage.jsx'))
const HostingComparison = lazy(() => import('./components/HostingComparison.jsx'))

function HomePage() {
  usePageMeta('1000X: websites, apps and software for growing businesses', 'A studio in Kerala that plans, designs and builds websites, online stores, mobile apps and business software.')
  // The first screen is shown before the browser starts on the rest of the page.
  const rest = useDeferredValue(true, false)
  return (
    <>
      <Hero />
      {rest ? (
        <>
          <Situations />
          <ServiceList title="What we can build for you" />
          <Featured />
          <Promises />
          <Steps title="How a project runs" steps={process} />
          <Reviews />
          <Questions questions={homeQuestions} />
          <Quote />
        </>
      ) : (
        <div className="h-svh" />
      )}
    </>
  )
}

function PricingPage() {
  usePageMeta(`Websites from ${price} & E-Commerce Hosting Comparison | 1000X`, `A business website from ${price} plus GST, ready in ${readyIn}, plus transparent e-commerce server and storage pricing comparison.`)
  return (
    <>
      <h1 className="sr-only">Pricing</h1>
      <Price />
      <HostingComparison />
      <Steps />
      <Questions />
      <Quote />
    </>
  )
}

function QuotePage() {
  usePageMeta('Start a project | 1000X', 'Tell us what you want to build and we’ll reply with our questions, then a plan and a price.')
  return (
    <div className="-mt-[clamp(72px,9vw,136px)]">
      <Quote as="h1" />
    </div>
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
  if (pathname === '/templates') {
    return <TemplatesPage />
  }
  if (pathname === '/book') {
    return <BookPage />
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

/** The offer sits above the opening screen, on the home page only. */
function HomeOffer() {
  const { pathname } = useRouter()
  return pathname === '/' ? <OfferBar /> : null
}

export default function App() {
  useSmoothScroll()

  return (
    <RouterProvider>
      <HomeOffer />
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
