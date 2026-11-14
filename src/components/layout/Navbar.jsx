import { useState, useEffect, useCallback, useRef, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FACILITO_CONTENT } from '../../content/facilito'
import BrandGlowBackground from '../ui/BrandGlowBackground'

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Facilito', href: '#facilito' },
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'Cotizar', href: '#cotizar' },
  { label: 'Fundador', href: '#contacto' },
]

const STAGGER = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } },
  item: {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 28 } },
  },
}

export default memo(function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#inicio')
  const [welcome, setWelcome] = useState(false)
  const [wText, setWText] = useState('')
  const rafRef = useRef(null)
  const logoRef = useRef(null)
  const mobileLogoRef = useRef(null)

  useEffect(() => {
    if (!welcome) return
    const msg = 'Bienvenido a Logic Code Spot'
    let i = 0
    setWText('')
    const id = setInterval(() => {
      setWText(msg.slice(0, ++i))
      if (i >= msg.length) { clearInterval(id); setTimeout(() => setWelcome(false), 1800) }
    }, 60)
    return () => clearInterval(id)
  }, [welcome])

  const handleScroll = useCallback(() => {
    if (rafRef.current) return
    rafRef.current = requestAnimationFrame(() => {
      setScrolled(window.scrollY > 20)
      let current = '#inicio'
      for (const { href } of NAV_LINKS) {
        const el = document.getElementById(href.slice(1))
        if (el && el.getBoundingClientRect().top <= 100) current = href
      }
      setActiveSection(current)
      rafRef.current = null
    })
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [handleScroll])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const close = useCallback(() => setOpen(false), [])

  const triggerLogoFlip = useCallback((ref) => {
    const el = ref?.current
    if (!el) return
    el.classList.remove('logo-flip-anim')
    void el.offsetWidth
    el.classList.add('logo-flip-anim')
  }, [])

  const handleLogoClick = () => {
    triggerLogoFlip(logoRef)
    setWelcome(false)
    setTimeout(() => setWelcome(true), 50)
  }

  const handleMobileBrandClick = () => {
    triggerLogoFlip(mobileLogoRef)
    triggerLogoFlip(logoRef)
    setWelcome(false)
    setTimeout(() => setWelcome(true), 50)
    close()
  }

  return (
    <nav role="navigation" aria-label="Navegación principal" className={`fixed top-0 inset-x-0 z-50 nav-root${scrolled ? ' nav-root--scrolled' : ''}`}>
      <style>{`
        .nav-root {
          transition: box-shadow 0.4s var(--ease-out-expo);
          padding-top: env(safe-area-inset-top, 0px);
          padding-left: env(safe-area-inset-left, 0px);
          padding-right: env(safe-area-inset-right, 0px);
        }
        .nav-root--scrolled {
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);
        }
        .nav-glass {
          position: absolute; inset: 0; pointer-events: none; z-index: 0;
          transition: background 0.45s var(--ease-out-expo), backdrop-filter 0.45s var(--ease-out-expo), border-color 0.45s;
          background: rgba(6, 14, 30, 0.28);
          backdrop-filter: blur(14px) saturate(1.35);
          -webkit-backdrop-filter: blur(14px) saturate(1.35);
          border-bottom: 1px solid transparent;
        }
        .nav-glass.scrolled {
          background: rgba(6,14,30,0.94);
          backdrop-filter: blur(24px) saturate(1.55);
          -webkit-backdrop-filter: blur(24px) saturate(1.55);
          border-bottom: 1px solid rgba(59,130,246,0.16);
        }
        .nav-inner {
          position: relative;
          z-index: 1;
          height: 4rem;
          transition: height 0.4s var(--ease-out-expo);
        }
        .nav-inner--scrolled {
          height: 3.5rem;
        }
        @media (min-width: 1024px) {
          .nav-inner { height: 4.5rem; }
          .nav-inner--scrolled { height: 4rem; }
        }
        @property --nb-angle { syntax:'<angle>'; initial-value:0deg; inherits:false; }
        @keyframes nb-spin { to { --nb-angle: 360deg; } }
        .nb-border {
          position:absolute; inset:0; border-radius:9999px; padding:2px;
          background: conic-gradient(from var(--nb-angle), #10b981, #34d399, #059669, #6ee7b7, #10b981);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor; mask-composite: exclude;
          animation: nb-spin 2.4s linear infinite;
        }
        .nb-inner {
          position:relative; display:inline-flex; align-items:center;
          border-radius:9999px; padding:0.5rem 1.25rem;
          background: linear-gradient(135deg,#071410 0%,#0d1f1a 100%);
          font-size:0.875rem; font-weight:700; color:#34d399;
          font-family: var(--font-heading);
          white-space:nowrap; text-decoration:none;
          transition: color .2s, background .2s;
        }
        .nb-inner:hover { background: linear-gradient(135deg,#102a1c 0%,#0f2820 100%); color:#6ee7b7; }
        @keyframes logo-flip {
          0%   { transform: perspective(400px) rotateY(0deg) scale(1); }
          40%  { transform: perspective(400px) rotateY(180deg) scale(1.15); }
          70%  { transform: perspective(400px) rotateY(270deg) scale(1.1); }
          100% { transform: perspective(400px) rotateY(360deg) scale(1); }
        }
        .logo-flip-anim { animation: logo-flip 0.65s cubic-bezier(0.34,1.56,0.64,1) forwards; }
        .nav-brand {
          position: relative;
          z-index: 2;
          isolation: isolate;
          transform: translateZ(0);
          backface-visibility: hidden;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
        }
        .nav-brand-title {
          font-family: var(--font-heading); font-weight: 700; font-size: 0.9375rem;
          color: #ffffff; opacity: 1; display: block; letter-spacing: -0.01em;
        }
        .nav-brand-sub {
          font-size: 0.6875rem; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 600;
          color: #86efac; opacity: 1;
          min-width: 11ch; display: inline-block;
        }
        .nav-brand-sub--accent {
          color: #7dd3fc;
        }
        .nav-brand-cursor { opacity: 1; color: #4ade80; }
        .nav-link {
          position: relative; font-size: 0.875rem; font-weight: 500;
          font-family: var(--font-body); padding: 0.25rem 0;
          transition: color 0.2s; text-decoration: none;
        }
        .nav-link.active { color: #fff; }
        .nav-link:not(.active) { color: rgba(255,255,255,0.55); }
        .nav-link:not(.active):hover { color: rgba(255,255,255,0.9); }
        .nav-indicator {
          position: absolute; bottom: -2px; left: 0; right: 0; height: 2.5px;
          border-radius: 9999px;
          background: linear-gradient(90deg, #3b82f6, #22c55e);
          box-shadow: 0 0 12px rgba(34,197,94,0.45);
        }
        .group:hover .nav-logo-img {
          filter: drop-shadow(0 0 22px rgba(34,197,94,0.85)) drop-shadow(0 0 40px rgba(30,64,175,0.65)) contrast(1.1) saturate(1.2) brightness(1.08) !important;
          transform: scale(1.04);
        }

        /* ── Mobile drawer ── */
        .mobile-overlay {
          position: fixed; inset: 0;
          background: rgba(2, 6, 18, 0.72);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          z-index: 40;
        }
        .mobile-panel {
          position: fixed; top: 0; right: 0; bottom: 0;
          width: min(340px, 92vw);
          z-index: 50;
          display: flex; flex-direction: column;
          overflow: hidden;
          border-left: 1px solid rgba(59, 130, 246, 0.14);
          box-shadow: -12px 0 48px rgba(0, 0, 0, 0.45);
        }
        .mobile-panel__bg {
          position: absolute; inset: 0; pointer-events: none; z-index: 0;
          background:
            linear-gradient(165deg, rgba(6, 14, 30, 0.98) 0%, rgba(10, 20, 45, 0.97) 45%, rgba(7, 18, 32, 0.99) 100%);
          backdrop-filter: blur(28px) saturate(1.35);
          -webkit-backdrop-filter: blur(28px) saturate(1.35);
        }
        .mobile-panel__bg::before {
          content: '';
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 120% 60% at 100% 0%, rgba(59, 130, 246, 0.18), transparent 55%),
            radial-gradient(ellipse 80% 50% at 0% 100%, rgba(16, 185, 129, 0.12), transparent 50%);
        }
        .mobile-panel__bg::after {
          content: '';
          position: absolute; inset: 0; opacity: 0.35;
          background-image:
            linear-gradient(rgba(0, 200, 150, 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 200, 150, 0.06) 1px, transparent 1px);
          background-size: 28px 28px;
          mask-image: linear-gradient(180deg, black 0%, transparent 85%);
          -webkit-mask-image: linear-gradient(180deg, black 0%, transparent 85%);
        }
        .mobile-panel__header {
          position: relative; z-index: 2; flex-shrink: 0;
          display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;
          padding: max(1rem, env(safe-area-inset-top)) 1rem 1rem 1.25rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .mobile-panel__brand {
          display: flex; align-items: center; gap: 0.75rem;
          min-width: 0; flex: 1; text-decoration: none;
        }
        .mobile-panel__logo-wrap { perspective: 400px; flex-shrink: 0; }
        .mobile-panel__logo {
          width: 50px; height: 50px; object-fit: contain; display: block;
          filter: drop-shadow(0 0 12px rgba(34, 197, 94, 0.5)) drop-shadow(0 0 24px rgba(30, 64, 175, 0.4));
        }
        .mobile-panel__brand-text { line-height: 1.2; min-width: 0; }
        .mobile-panel__title {
          display: block; font-family: var(--font-heading); font-weight: 700;
          font-size: 0.875rem; color: #fff; letter-spacing: -0.01em;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .mobile-panel__sub {
          display: block; font-size: 0.625rem; letter-spacing: 0.1em;
          text-transform: uppercase; font-weight: 600; color: #7dd3fc;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .mobile-panel__close {
          flex-shrink: 0; width: 40px; height: 40px; border-radius: 12px;
          background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; color: #fff; transition: background 0.2s, border-color 0.2s;
        }
        .mobile-panel__close:hover,
        .mobile-panel__close:focus-visible {
          background: rgba(59, 130, 246, 0.15);
          border-color: rgba(59, 130, 246, 0.25);
        }
        .mobile-panel__nav {
          position: relative; z-index: 2; flex: 1;
          overflow-y: auto; overflow-x: hidden;
          padding: 1rem 1.25rem;
          -webkit-overflow-scrolling: touch;
        }
        .mobile-panel__nav-label {
          font-size: 0.625rem; font-weight: 700; letter-spacing: 0.14em;
          text-transform: uppercase; color: rgba(255, 255, 255, 0.35);
          margin-bottom: 0.5rem; padding-left: 0.25rem;
        }
        .mobile-panel__links { display: flex; flex-direction: column; gap: 0.25rem; }
        .mobile-panel__footer {
          position: relative; z-index: 2; flex-shrink: 0;
          padding: 1rem 1.25rem max(1.25rem, env(safe-area-inset-bottom));
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: linear-gradient(180deg, transparent, rgba(6, 14, 30, 0.6));
        }
        .mobile-link {
          font-size: 1rem; font-weight: 500; font-family: var(--font-heading);
          padding: 0.875rem 1rem; border-radius: 12px;
          transition: color 0.2s, background 0.2s, transform 0.2s;
          min-height: 48px;
          display: flex; align-items: center; gap: 0.75rem;
          text-decoration: none;
          border: 1px solid transparent;
        }
        .mobile-link.active {
          color: #fff;
          background: linear-gradient(90deg, rgba(30, 64, 175, 0.28), rgba(34, 197, 94, 0.14));
          border-color: rgba(59, 130, 246, 0.2);
        }
        .mobile-link:not(.active) {
          color: rgba(255, 255, 255, 0.72);
        }
        .mobile-link:not(.active):active {
          color: #fff;
          background: rgba(255, 255, 255, 0.06);
          transform: scale(0.99);
        }
        .mobile-cta {
          display: flex; align-items: center; justify-content: center; gap: 0.5rem;
          width: 100%; min-height: 50px; border-radius: 14px;
          font-family: var(--font-heading); font-weight: 700; font-size: 0.9375rem;
          color: #6ee7b7; text-decoration: none;
          background: linear-gradient(135deg, #071410 0%, #0d1f1a 100%);
          border: 2px solid rgba(16, 185, 129, 0.45);
          box-shadow: 0 0 24px rgba(16, 185, 129, 0.12);
          transition: background 0.2s, border-color 0.2s, box-shadow 0.2s;
        }
        .mobile-cta:active {
          background: linear-gradient(135deg, #102a1c 0%, #0f2820 100%);
          border-color: rgba(52, 211, 153, 0.6);
          box-shadow: 0 0 28px rgba(16, 185, 129, 0.2);
        }
      `}</style>

      <BrandGlowBackground variant="nav" intensity={0.22} showRing showFloor={false} />
      <div aria-hidden="true" className={`nav-glass ${scrolled ? 'scrolled' : ''}`} />

      <div className={`container-xl flex items-center justify-between nav-inner${scrolled ? ' nav-inner--scrolled' : ''}`}>
        {/* Logo */}
        <a
          href="#inicio"
          onClick={handleLogoClick}
          className="flex items-center gap-3 shrink-0 group outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-xl"
          aria-label="Logic Code Spot — inicio"
          style={{ textDecoration: 'none' }}
        >
          <div style={{ perspective: '400px' }}>
            <img
              ref={logoRef}
              src="/LCS.png" alt="" aria-hidden="true"
              onAnimationEnd={() => logoRef.current?.classList.remove('logo-flip-anim')}
              width={164} height={164}
              style={{
                width: 'clamp(52px, 8vw, 68px)', height: 'clamp(52px, 8vw, 68px)',
                objectFit: 'contain',
                imageRendering: '-webkit-optimize-contrast',
                filter: 'drop-shadow(0 0 16px rgba(34,197,94,0.60)) drop-shadow(0 0 32px rgba(30,64,175,0.50)) contrast(1.08) saturate(1.15) brightness(1.04)',
                willChange: 'transform',
                transition: 'transform 0.35s var(--ease-out-expo), filter 0.35s var(--ease-out-expo)',
              }}
              className="nav-logo-img"
            />
          </div>
          <div className="hidden min-[370px]:block nav-brand" style={{ lineHeight: 1.2 }}>
            <span className="nav-brand-title">Logic Code Spot</span>
            <span className={`nav-brand-sub${welcome ? '' : ' nav-brand-sub--accent'}`}>
              {welcome ? <>{wText}<span className="nav-brand-cursor">▌</span></> : 'Software Solutions'}
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-7" role="list">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} role="listitem" className={`nav-link ${activeSection === l.href ? 'active' : ''}`}>
              {l.label}
              {activeSection === l.href && (
                <motion.span layoutId="nav-pill" className="nav-indicator" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block relative shrink-0" style={{ padding: 2, borderRadius: 9999 }}>
          <span className="nb-border" aria-hidden="true" />
          <a href={FACILITO_CONTENT.ctas.primary.href} target="_blank" rel="noopener noreferrer" className="nb-inner">
            {FACILITO_CONTENT.ctas.primary.label}
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden relative flex flex-col gap-[5px] p-2.5 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-all duration-200"
          style={{ background: open ? 'rgba(59,130,246,0.18)' : 'transparent' }}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className={`block w-[20px] h-[2px] bg-white rounded-full origin-center transition-all duration-300 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-[20px] h-[2px] bg-white rounded-full transition-all duration-300 ${open ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-[20px] h-[2px] bg-white rounded-full origin-center transition-all duration-300 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu — slides from right */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mobile-overlay"
              onClick={close}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menú de navegación"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden mobile-panel"
            >
              <div className="mobile-panel__bg" aria-hidden="true" />

              <header className="mobile-panel__header">
                <a
                  href="#inicio"
                  onClick={handleMobileBrandClick}
                  className="mobile-panel__brand nav-brand"
                  aria-label="Logic Code Spot — inicio"
                >
                  <div className="mobile-panel__logo-wrap">
                    <img
                      ref={mobileLogoRef}
                      src="/LCS.png"
                      alt=""
                      aria-hidden="true"
                      width={100}
                      height={100}
                      className="mobile-panel__logo"
                      onAnimationEnd={() => mobileLogoRef.current?.classList.remove('logo-flip-anim')}
                    />
                  </div>
                  <div className="mobile-panel__brand-text">
                    <span className="mobile-panel__title">Logic Code Spot</span>
                    <span className="mobile-panel__sub">
                      {welcome ? <>{wText}<span className="nav-brand-cursor">▌</span></> : 'Software Solutions'}
                    </span>
                  </div>
                </a>
                <button type="button" onClick={close} className="mobile-panel__close" aria-label="Cerrar menú">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>
              </header>

              <nav className="mobile-panel__nav" aria-label="Enlaces del sitio">
                <p className="mobile-panel__nav-label">Navegación</p>
                <motion.div
                  variants={STAGGER.container}
                  initial="hidden"
                  animate="visible"
                  className="mobile-panel__links"
                >
                  {NAV_LINKS.map((l) => (
                    <motion.a
                      key={l.href}
                      variants={STAGGER.item}
                      href={l.href}
                      onClick={close}
                      className={`mobile-link ${activeSection === l.href ? 'active' : ''}`}
                    >
                      {activeSection === l.href && (
                        <span style={{ width: 3, height: 16, borderRadius: 9999, background: 'linear-gradient(180deg,#3b82f6,#22c55e)', flexShrink: 0 }} aria-hidden="true" />
                      )}
                      {l.label}
                    </motion.a>
                  ))}
                </motion.div>
              </nav>

              <footer className="mobile-panel__footer">
                <motion.a
                  href={FACILITO_CONTENT.ctas.primary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="mobile-cta"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.3, ease: 'easeOut' }}
                >
                  <span aria-hidden="true" style={{ fontSize: '1rem' }}>⚡</span>
                  {FACILITO_CONTENT.ctas.primary.label}
                </motion.a>
              </footer>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  )
})