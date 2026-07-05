import { useState, useEffect, useCallback, useRef, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FACTP_URL } from '../../config/constants'

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'FactP', href: '#factp' },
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

  useEffect(() => {
    if (!welcome) return
    const msg = 'Bienvenido a Logic Code'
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

  const handleLogoClick = () => {
    const el = logoRef.current
    if (el) {
      el.classList.remove('logo-flip-anim')
      void el.offsetWidth
      el.classList.add('logo-flip-anim')
    }
    setWelcome(false)
    setTimeout(() => setWelcome(true), 50)
  }

  return (
    <nav role="navigation" aria-label="Navegación principal" className={`fixed top-0 inset-x-0 z-50 nav-root${scrolled ? ' nav-root--scrolled' : ''}`}>
      <style>{`
        .nav-root {
          transition: box-shadow 0.4s var(--ease-out-expo);
        }
        .nav-root--scrolled {
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);
        }
        .nav-glass {
          position: absolute; inset: 0; pointer-events: none;
          transition: background 0.45s var(--ease-out-expo), backdrop-filter 0.45s var(--ease-out-expo), border-color 0.45s;
          background: rgba(6, 14, 30, 0.25);
          backdrop-filter: blur(8px) saturate(1.1);
          -webkit-backdrop-filter: blur(8px) saturate(1.1);
          border-bottom: 1px solid transparent;
        }
        .nav-glass.scrolled {
          background: rgba(6,14,30,0.92);
          backdrop-filter: blur(20px) saturate(1.4);
          -webkit-backdrop-filter: blur(20px) saturate(1.4);
          border-bottom: 1px solid rgba(59,130,246,0.12);
        }
        .nav-inner {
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
        .nav-brand-title {
          font-family: var(--font-heading); font-weight: 700; font-size: 0.9375rem;
          color: #ffffff; opacity: 1; display: block; letter-spacing: -0.01em;
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
        }
        .nav-brand-sub {
          font-size: 0.6875rem; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 600;
          color: #7dd3fc; opacity: 1;
          min-width: 11ch; display: inline-block;
        }
        .nav-brand-sub--gradient {
          background: linear-gradient(90deg, #93c5fd 0%, #4ade80 100%);
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent;
          color: #7dd3fc;
        }
        @supports not ((-webkit-background-clip: text) or (background-clip: text)) {
          .nav-brand-sub--gradient { -webkit-text-fill-color: #7dd3fc; color: #7dd3fc; }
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
          position: absolute; bottom: -2px; left: 0; right: 0; height: 2px;
          border-radius: 9999px;
          background: linear-gradient(90deg, #3b82f6, #22c55e);
        }

        /* Mobile slide from right */
        .mobile-overlay {
          position: fixed; inset: 0; top: 64px;
          background: rgba(0,0,0,0.5);
          z-index: 40;
        }
        .mobile-panel {
          position: fixed; top: 0; right: 0; bottom: 0;
          width: min(320px, 85vw);
          background: rgba(10,14,39,0.97);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-left: 1px solid rgba(255,255,255,0.07);
          z-index: 50;
          display: flex; flex-direction: column;
          padding: 5rem 1.5rem 2rem;
        }
        .mobile-link {
          font-size: 1rem; font-weight: 500; font-family: var(--font-heading);
          padding: 0.875rem 1rem; border-radius: 12px;
          transition: all 0.2s; min-height: 48px;
          display: flex; align-items: center; gap: 0.75rem;
          text-decoration: none;
        }
        .mobile-link.active {
          color: #fff;
          background: linear-gradient(90deg, rgba(30,64,175,0.20), rgba(34,197,94,0.10));
        }
        .mobile-link:not(.active) {
          color: rgba(255,255,255,0.6);
        }
        .mobile-link:not(.active):hover {
          color: #fff; background: rgba(255,255,255,0.05);
        }
      `}</style>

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
                width: 'clamp(48px, 8vw, 62px)', height: 'clamp(48px, 8vw, 62px)',
                objectFit: 'contain',
                imageRendering: '-webkit-optimize-contrast',
                filter: 'drop-shadow(0 0 16px rgba(34,197,94,0.60)) drop-shadow(0 0 32px rgba(30,64,175,0.50)) contrast(1.08) saturate(1.15) brightness(1.04)',
                willChange: 'transform',
                transition: 'transform 0.3s',
              }}
            />
          </div>
          <div className="hidden min-[370px]:block" style={{ lineHeight: 1.2 }}>
            <span className="nav-brand-title">Logic Code Spot</span>
            <span className={`nav-brand-sub${welcome ? '' : ' nav-brand-sub--gradient'}`}>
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
          <a href={FACTP_URL} target="_blank" rel="noopener noreferrer" className="nb-inner">Facturar Ahora</a>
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
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden mobile-panel"
            >
              {/* Close button */}
              <button
                onClick={close}
                aria-label="Cerrar menú"
                style={{
                  position: 'absolute', top: '1.25rem', right: '1.25rem',
                  width: 40, height: 40, borderRadius: 12,
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: '#fff', zIndex: 10,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
              <motion.div
                variants={STAGGER.container}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-1"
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

                <motion.div variants={STAGGER.item} className="pt-4 mt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <a
                    href={FACTP_URL} target="_blank" rel="noopener noreferrer" onClick={close}
                    className="flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl font-bold text-[15px] text-emerald-300"
                    style={{
                      fontFamily: 'var(--font-heading)',
                      background: 'linear-gradient(135deg,#071410 0%,#0d1f1a 100%)',
                      border: '2px solid rgba(16,185,129,0.5)',
                      boxShadow: '0 0 20px rgba(16,185,129,0.15)',
                    }}
                  >
                    <span style={{ fontSize: '1rem' }}>⚡</span>
                    Facturar Ahora
                  </a>
                </motion.div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  )
})