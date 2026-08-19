import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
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
import ErrorBoundary from './components/ErrorBoundary'
import { shouldSkipIntro } from './utils/runtime'
import { WHATSAPP_HELLO } from './config/constants'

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
      <img src="/LCS.png" alt="" width={100} height={100} style={{ opacity: 0.85, objectFit: 'contain' }} />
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

function markIntroSeen() {
  try {
    sessionStorage.setItem('lcs_intro_seen', 'true')
  } catch {
    /* private mode */
  }
}

export default function App() {
  useContentProtection()

  const [introComplete, setIntroComplete] = useState(() => shouldSkipIntro())

  const completeIntro = useCallback(() => {
    markIntroSeen()
    setIntroComplete(true)
  }, [])

  if (!introComplete) {
    return (
      <ErrorBoundary fallback={<IntroCrash onComplete={completeIntro} />}>
        <Suspense fallback={<IntroFallback />}>
          <IntroScene onComplete={completeIntro} />
        </Suspense>
      </ErrorBoundary>
    )
  }

  return (
    <ErrorBoundary fallback={<SiteCrash />}>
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
    </ErrorBoundary>
  )
}

function SiteCrash() {
  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#060e1e',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <img src="/LCS.png" alt="" width={80} height={80} style={{ objectFit: 'contain', marginBottom: '1.25rem' }} />
      <p style={{ marginBottom: '1.25rem', color: 'rgba(255,255,255,0.8)' }}>
        Algo salió mal. Recarga la página o escríbenos por WhatsApp.
      </p>
      <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" className="btn-green">
        WhatsApp
      </a>
    </div>
  )
}

function IntroCrash({ onComplete }) {
  useEffect(() => {
    onComplete()
  }, [onComplete])
  return <IntroFallback />
}
