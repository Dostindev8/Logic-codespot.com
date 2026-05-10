import { lazy, Suspense, useState } from 'react'
import IntroScene from './components/IntroScene/IntroScene'
import { useContentProtection } from './hooks/useContentProtection'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import Stats from './components/sections/Stats'
import Services from './components/sections/Services'
import Benefits from './components/sections/Benefits'
import FactP from './components/sections/FactP'
import CEOSection from './components/sections/CTA'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/ui/WhatsAppButton'
import SmoothScrollProvider from './components/providers/SmoothScrollProvider'

const Portfolio = lazy(() => import('./components/sections/Portfolio'))
const Testimonials = lazy(() => import('./components/sections/Testimonials'))

export default function App() {
  useContentProtection()

  const [introComplete, setIntroComplete] = useState(
    () => sessionStorage.getItem('lcs_intro_seen') === 'true'
  )

  if (!introComplete) {
    return (
      <IntroScene
        onComplete={() => {
          sessionStorage.setItem('lcs_intro_seen', 'true')
          setIntroComplete(true)
        }}
      />
    )
  }

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen overflow-x-hidden site-wrapper">
        <a href="#main-content" className="skip-nav">Saltar al contenido</a>
        <Navbar />
        <main id="main-content">
          <Hero />
          <Stats />
          <Services />
          <Benefits />
          <FactP />
          <Suspense fallback={null}>
            <Portfolio />
            <div className="section-divider" />
            <Testimonials />
          </Suspense>
          <div className="section-divider" />
          <CEOSection />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </SmoothScrollProvider>
  )
}
