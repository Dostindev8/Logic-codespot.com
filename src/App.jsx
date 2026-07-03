import { lazy, Suspense, useState } from 'react'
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

const IntroScene = lazy(() => import('./components/IntroScene/IntroScene'))
const Portfolio = lazy(() => import('./components/sections/Portfolio'))
const Testimonials = lazy(() => import('./components/sections/Testimonials'))

function IntroFallback() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
      }}
      aria-busy="true"
      aria-label="Cargando experiencia"
    >
      <img src="/LCS.png" alt="" width={100} height={100} style={{ opacity: 0.85 }} />
      <div
        style={{
          marginTop: '1.5rem',
          width: 160,
          height: 2,
          background: 'rgba(255,255,255,0.1)',
          borderRadius: 1,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: '40%',
            background: '#22c55e',
            animation: 'introFallbackPulse 1.2s ease-in-out infinite',
          }}
        />
      </div>
      <style>{`
        @keyframes introFallbackPulse {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(250%); }
        }
      `}</style>
    </div>
  )
}

export default function App() {
  useContentProtection()

  const [introComplete, setIntroComplete] = useState(
    () => sessionStorage.getItem('lcs_intro_seen') === 'true'
  )

  if (!introComplete) {
    return (
      <Suspense fallback={<IntroFallback />}>
        <IntroScene
          onComplete={() => {
            sessionStorage.setItem('lcs_intro_seen', 'true')
            setIntroComplete(true)
          }}
        />
      </Suspense>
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
