import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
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
    case '/quote':
      return <Quote />
    default:
      return (
        <>
          <Hero />
          <Work />
          <Services />
          <Quote />
        </>
      )
  }
}

export default function App() {
  useSmoothScroll()

  return (
    <RouterProvider>
      <Header />
      <main>
        <Pages />
      </main>
      <Footer />
      <WhatsAppButton />
    </RouterProvider>
  )
}
