import OfferBar from './components/OfferBar.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Reasons from './components/Reasons.jsx'
import Price from './components/Price.jsx'
import Steps from './components/Steps.jsx'
import Questions from './components/Questions.jsx'
import Services from './components/Services.jsx'
import Quote from './components/Quote.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import { RouterProvider, useRouter } from './hooks/useRouter.jsx'

function Pages() {
  const { pathname } = useRouter()

  switch (pathname) {
    case '/work':
      return <Work />
    case '/services':
      return <Services />
    case '/pricing':
      return (
        <>
          <Price />
          <Steps />
          <Questions />
          <Quote />
        </>
      )
    case '/quote':
      return <Quote />
    default:
      return (
        <>
          <Hero />
          <Work />
          <Reasons />
          <Price />
          <Services />
          <Steps />
          <Questions />
          <Quote />
        </>
      )
  }
}

export default function App() {
  useSmoothScroll()

  return (
    <RouterProvider>
      <OfferBar />
      <Header />
      <main>
        <Pages />
      </main>
      <Footer />
      <WhatsAppButton />
    </RouterProvider>
  )
}
