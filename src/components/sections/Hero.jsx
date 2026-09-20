import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useAnimation } from 'framer-motion'
import { WHATSAPP_HELLO, INSTAGRAM_URL } from '../../config/constants'
import SectionBackdrop from '../ui/SectionBackdrop'
import Starfield from '../ui/Starfield'
import HeroTypingBadge from '../ui/HeroTypingBadge'
import HeroBackgroundVideos from '../ui/HeroBackgroundVideos'

const EASE = [0.16, 1, 0.3, 1]
const INTERVAL = 4800
const MOTION_FAST = 0.55

const SLIDES = [
  { src: '/img/dashboard.webp', fallback: '/img/dashboard.png', alt: 'Dashboard FactP — Ingresos y Facturación', pos: 'center 22%' },
  { src: '/img/hero-dashboard.webp', fallback: '/img/hero-dashboard.png', alt: 'Dashboard Fiscal — 100% Conforme DGII', pos: 'center 28%' },
  { src: '/image3.webp', fallback: '/image3.jpeg', alt: 'Gestión de negocio desde cualquier dispositivo', pos: 'center top' },
  { src: '/image4.webp', fallback: '/image4.jpeg', alt: 'App móvil FactP — Cotizaciones y Facturas', pos: 'center top' },
  { src: '/newFactP.webp', fallback: '/newFactP.jpeg', alt: 'Nueva versión FactP — Evolución constante', pos: 'center top' },
  { src: '/Vendelette2.webp', fallback: '/Vendelette2.png', alt: 'Vendelette — E-commerce y tiendas en línea', pos: 'center top', href: 'https://vendelette.vercel.app/' },
  { src: '/Cobranza.webp', fallback: '/Cobranza.jpeg', alt: 'Sistema de Cobranza — Gestión y seguimiento', pos: 'center top' },
  { src: '/Goprize.webp', fallback: '/Goprize.jpeg', alt: 'Goprize — Plataforma interactiva', pos: 'center top' },
  { src: '/Robin.webp', fallback: '/Robin.jpeg', alt: 'Sistema Robin — Análisis y datos', pos: 'center top' },
  { src: '/Robin2.webp', fallback: '/Robin2.jpeg', alt: 'Sistema Robin — Innovación continua', pos: 'center top' },
  { src: '/LCS.png', alt: 'Logic Code Spot — Síguenos en Instagram', pos: 'center', logo: true, href: INSTAGRAM_URL },
]

const TRUST = [
  { emoji: '✓', label: '100% DGII' },
  { emoji: '🔒', label: 'Seguro' },
  { emoji: '⚡', label: 'Soporte 8am–5pm' },
  { emoji: '🤝', label: 'Confidencial' },
]

/* Magnetic hover CTA — transform only (no layout props) */
function MagneticBtn({ children, href, className, ...props }) {
  const ref = useRef(null)
  const reducedRef = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedRef.current = mq.matches
    const update = () => { reducedRef.current = mq.matches }
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const onMove = useCallback((e) => {
    const el = ref.current; if (!el || reducedRef.current) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left - r.width / 2) * 0.2
    const y = (e.clientY - r.top - r.height / 2) * 0.2
    el.style.transform = `translate(${x}px,${y}px) scale(1.02)`
  }, [])
  const onLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = 'translate(0,0) scale(1)'
  }, [])
  return (
    <a ref={ref} href={href} className={className} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ transition: 'transform 0.3s var(--ease-out-expo)', display: 'inline-flex' }} {...props}>
      {children}
    </a>
  )
}

export default function Hero() {
  const [slide, setSlide] = useState(0)
  const [flipping, setFlipping] = useState(false)
  const [carouselActive, setCarouselActive] = useState(true)
  const logoControls = useAnimation()
  const rafRef = useRef(null)
  const startRef = useRef(Date.now())
  const sectionRef = useRef(null)
  const progressEl = useRef(null)
  const floatRef = useRef(null)
  const floatRaf = useRef(null)
  const reducedMotionRef = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotionRef.current = mq.matches
    const update = () => { reducedMotionRef.current = mq.matches }
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const onFloatMove = useCallback((e) => {
    if (reducedMotionRef.current || !floatRef.current) return
    const el = floatRef.current
    const r = el.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 10
    const y = ((e.clientY - r.top) / r.height - 0.5) * 8
    if (floatRaf.current) cancelAnimationFrame(floatRaf.current)
    floatRaf.current = requestAnimationFrame(() => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${x * 0.12}deg)`
    })
  }, [])

  const onFloatLeave = useCallback(() => {
    if (!floatRef.current) return
    floatRef.current.style.transform = 'translate3d(0,0,0) rotate(0deg)'
  }, [])

  useEffect(() => {
    SLIDES.slice(0, 5).forEach(({ src }) => {
      if (!src) return
      const img = new Image()
      img.decoding = 'async'
      img.src = src
    })
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setCarouselActive(entry.isIntersecting),
      { threshold: 0.15 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const handleLogoClick = async () => {
    if (flipping) return
    setFlipping(true)
    await logoControls.start({
      rotateY: [0, 90, 180, 270, 360], scale: [1, 1.18, 1.24, 1.18, 1],
      transition: { duration: 0.72, ease: [0.34, 1.56, 0.64, 1] },
    })
    setFlipping(false)
    window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer')
  }

  useEffect(() => {
    if (!carouselActive) return
    startRef.current = Date.now()
    if (progressEl.current) progressEl.current.style.width = '0%'
    const tick = () => {
      const pct = Math.min((Date.now() - startRef.current) / INTERVAL, 1)
      if (progressEl.current) progressEl.current.style.width = `${pct * 100}%`
      if (pct < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    const t = setTimeout(() => setSlide(s => (s + 1) % SLIDES.length), INTERVAL)
    return () => { clearTimeout(t); cancelAnimationFrame(rafRef.current) }
  }, [slide, carouselActive])

  const cur = SLIDES[slide]

  return (
    <>
      <style>{`
        .hero-section {
          position: relative; min-height: 100svh; display: flex; align-items: center;
          overflow-x: clip; overflow-y: hidden;
          background: #060e1e;
        }
        .hero-section .section-backdrop {
          z-index: 3;
          opacity: 0.42;
        }
        .hero-bg-gradient {
          position: absolute; inset: 0; z-index: 4; pointer-events: none;
          background: linear-gradient(
            160deg,
            rgba(6, 14, 30, 0.55) 0%,
            rgba(10, 22, 40, 0.32) 30%,
            rgba(15, 32, 68, 0.22) 70%,
            rgba(6, 14, 30, 0.62) 100%
          );
        }
        /* Mesh texture above video — ~40% so footage stays visible */
        .hero-mesh {
          position: absolute; inset: 0; z-index: 5; pointer-events: none; opacity: 0.38;
          background:
            radial-gradient(ellipse 80% 50% at 20% 40%, rgba(30,64,175,0.20), transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 60%, rgba(34,197,94,0.12), transparent 50%),
            radial-gradient(ellipse 50% 50% at 50% 20%, rgba(59,130,246,0.10), transparent 55%);
          animation: meshShift 24s ease-in-out infinite;
        }
        @keyframes meshShift {
          0%   { transform: scale(1) translate(0,0); }
          50%  { transform: scale(1.05) translate(-2%,3%); }
          100% { transform: scale(1) translate(2%,-2%); }
        }
        .hero-grid-dots {
          position: absolute; inset: 0; pointer-events: none; z-index: 6;
          background-image: radial-gradient(rgba(255,255,255,.04) 1px, transparent 1px);
          background-size: 44px 44px;
          mask-image: radial-gradient(ellipse 90% 80% at 50% 40%, black 20%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 90% 80% at 50% 40%, black 20%, transparent 80%);
          opacity: 0.4;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-mesh { animation: none; }
        }
        .hero-inner {
          width: 100%; max-width: 1280px; margin: 0 auto;
          padding: 10rem clamp(1.25rem, 4.5vw, 2rem) 7rem;
          display: grid; grid-template-columns: 1fr; gap: 4rem;
          align-items: center; position: relative; z-index: 10;
          box-sizing: border-box;
        }
        @media (min-width: 1024px) {
          .hero-inner { grid-template-columns: 55fr 45fr; gap: 7rem; padding: 12rem 2rem 8rem; }
        }
        .hero-left {
          display: flex; flex-direction: column; align-items: center; text-align: center;
          width: 100%; max-width: 100%; min-width: 0;
        }
        @media (min-width: 1024px) { .hero-left { align-items: flex-start; text-align: left; } }
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: .5rem;
          font-size: clamp(0.625rem, 2.8vw, 0.75rem); font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
          color: #93c5fd; background: rgba(30,64,175,0.18);
          border: 1px solid rgba(59,130,246,0.35); border-radius: 999px;
          padding: .4rem clamp(0.85rem, 3vw, 1rem); margin-bottom: 2.5rem;
          font-family: var(--font-heading);
          max-width: min(100%, 36rem); width: fit-content;
          line-height: 1.35;
          box-sizing: border-box;
        }
        .hero-eyebrow-text {
          display: inline-flex; align-items: center;
          min-width: 0; max-width: 100%;
        }
        .hero-eyebrow-typed {
          color: #93c5fd; opacity: 1;
          white-space: normal;
          word-break: break-word;
        }
        @media (min-width: 480px) {
          .hero-eyebrow-typed { white-space: nowrap; }
        }
        .hero-eyebrow-cursor {
          display: inline-block;
          width: 2px; height: 0.95em; margin-left: 3px; flex-shrink: 0;
          background: #4ade80;
          border-radius: 1px;
          box-shadow: 0 0 6px rgba(74, 222, 128, 0.75);
          animation: heroCursorBlink 1.05s ease-in-out infinite;
        }
        @keyframes heroCursorBlink {
          0%, 45% { opacity: 1; }
          50%, 95% { opacity: 0; }
          100% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-eyebrow-cursor { animation: none; opacity: 1; }
        }
        .eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%; background: #22c55e;
          box-shadow: 0 0 6px rgba(34,197,94,.8);
          animation: pulseDot 2s ease-in-out infinite;
        }
        @keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.7)} }
        .hero-h1 {
          font-family: var(--font-heading);
          font-size: clamp(2.5rem, 5.5vw, 4rem); font-weight: 800;
          line-height: 1.02; letter-spacing: -.042em; color: #fff; margin-bottom: 2.25rem;
          text-shadow: 0 2px 24px rgba(0,0,0,0.35);
        }
        .hero-h1 .grad {
          background: linear-gradient(135deg, #60a5fa 0%, #22c55e 60%, #4ade80 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .hero-sub {
          font-size: clamp(.95rem, 1.5vw, 1.0625rem); line-height: 1.75;
          color: rgba(237,237,237,.82); max-width: 36rem; margin-bottom: 4rem;
          letter-spacing: -0.01em;
        }
        .cta-row { display:flex; flex-direction:column; gap:1.2rem; width:100%; margin-bottom:5rem; }
        @media (min-width:480px) { .cta-row { flex-direction:row; width:auto; } }
        .btn-wa {
          display:inline-flex; align-items:center; justify-content:center; gap:.5rem;
          padding:.9rem 1.75rem; font-size:.9375rem; font-weight:600; color:#fff;
          font-family: var(--font-heading);
          background: var(--grad-green); border-radius:999px; border:none; cursor:pointer; text-decoration:none;
          box-shadow: 0 8px 28px rgba(37,211,102,.35), 0 0 0 1px rgba(37,211,102,.15);
          transition: box-shadow 0.35s var(--ease-out-expo), filter 0.35s var(--ease-out-expo);
        }
        .btn-wa:hover, .btn-wa:focus-visible {
          box-shadow: 0 14px 44px rgba(37,211,102,.48), 0 0 0 1px rgba(37,211,102,.28);
          filter: brightness(1.04);
        }
        .btn-outline {
          display:inline-flex; align-items:center; justify-content:center; gap:.5rem;
          padding:.9rem 1.75rem; font-size:.9375rem; font-weight:500; color:#fff;
          font-family: var(--font-heading);
          background:rgba(30,64,175,.10); border:1px solid rgba(59,130,246,.25);
          border-radius:999px; text-decoration:none;
          transition: box-shadow 0.35s var(--ease-out-expo), background 0.35s var(--ease-out-expo), border-color 0.35s var(--ease-out-expo), filter 0.35s var(--ease-out-expo);
        }
        .btn-outline:hover, .btn-outline:focus-visible {
          background: rgba(30,64,175,.22); border-color: rgba(59,130,246,.55);
          box-shadow: 0 10px 32px rgba(30,64,175,.28);
          filter: brightness(1.05);
        }
        .trust-row { display:flex; flex-wrap:wrap; justify-content:center; gap:.85rem; }
        @media (min-width:1024px) { .trust-row { justify-content:flex-start; gap: .75rem 1rem; } }
        .trust-pill {
          display:flex; align-items:center; gap:.4rem; padding:.4rem 1rem;
          border-radius:999px; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);
          font-size:.75rem; font-weight:500; color:rgba(255,255,255,.78);
          transition: transform 0.3s var(--ease-out-expo), box-shadow 0.3s var(--ease-out-expo), border-color 0.3s, background 0.3s;
        }
        .trust-pill:hover, .trust-pill:focus-visible {
          transform: translateY(-2px);
          border-color: rgba(255,255,255,.16);
          background: rgba(255,255,255,.06);
          box-shadow: 0 8px 22px rgba(0,0,0,.28), 0 0 16px rgba(34,197,94,.08);
        }
        @media (prefers-reduced-motion: reduce) {
          .trust-pill:hover, .trust-pill:focus-visible { transform: none; }
        }
        /* Right visual */
        .hero-right { position:relative; display:flex; align-items:center; justify-content:center; }
        .hero-float {
          position: relative; width: 100%; max-width: 480px;
          will-change: transform;
          transition: transform 0.45s var(--ease-out-expo);
        }
        .carousel-wrap {
          position:relative; width:100%; max-width:520px; border-radius:20px; overflow:hidden;
          background:#080b1a; border:1px solid rgba(255,255,255,.09);
          box-shadow: 0 50px 100px rgba(0,0,0,.6), 0 0 80px rgba(99,102,241,.09);
          aspect-ratio: 4/3;
          max-height: 50vh; /* Prevents overflow on very narrow screens */
        }
        .carousel-img {
          position:absolute; inset:0; width:100%; height:100%;
          object-fit:contain; object-position:center;
          border-radius:20px; background:#080b1a;
        }
        .carousel-img-link {
          position:absolute; inset:0; display:block; border-radius:20px;
          cursor:pointer; text-decoration:none;
        }
        .carousel-img-link .carousel-img { position:relative; inset:auto; }
        .carousel-shine {
          position:absolute; inset:0; border-radius:20px; pointer-events:none; z-index:2;
          background: linear-gradient(135deg, rgba(255,255,255,.04) 0%, transparent 50%, rgba(255,255,255,.02) 100%);
        }
        .progress-wrap { position:absolute; bottom:0; left:0; right:0; height:3px; background:rgba(255,255,255,.08); z-index:5; }
        .progress-fill { height:100%; background:linear-gradient(90deg,#3b82f6,#22c55e); border-radius:0 2px 2px 0; }
        .slide-dots { display:flex; align-items:center; justify-content:center; gap:6px; margin-top:.75rem; }
        .slide-dot { height:4px; border-radius:999px; background:rgba(255,255,255,.18); transition:width .35s,background .35s; }
        .slide-dot.active { background:linear-gradient(90deg,#3b82f6,#22c55e); }
        .carousel-glow {
          position:absolute; inset:-40px; background:linear-gradient(135deg,rgba(30,64,175,.18),rgba(34,197,94,.12));
          filter:blur(60px); border-radius:30px; pointer-events:none; z-index:0;
        }
        .logo-slide {
          position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center;
          gap:1.25rem; border-radius:20px; cursor:pointer;
          background:radial-gradient(ellipse at 50% 42%, #0a1a40 0%, #060e1e 70%);
          user-select:none;
        }
        .logo-slide-img {
          width:72%; max-width:240px; object-fit:contain;
          image-rendering: -webkit-optimize-contrast;
          image-rendering: crisp-edges;
          filter: drop-shadow(0 0 24px rgba(34,197,94,0.50)) drop-shadow(0 0 60px rgba(30,64,175,0.45)) contrast(1.08) saturate(1.15) brightness(1.05);
          mix-blend-mode: normal;
        }
        .logo-slide-cta {
          display:inline-flex; align-items:center; gap:.45rem; font-size:.8rem; font-weight:600;
          letter-spacing:.06em; color:rgba(255,255,255,.65);
          background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.10);
          border-radius:999px; padding:.35rem 1rem; pointer-events:none;
        }
        .bottom-fade {
          position:absolute; bottom:0; left:0; right:0; height:120px;
          background:linear-gradient(transparent, rgba(6,14,30,0.92)); pointer-events:none; z-index:5;
        }
      `}</style>

      <section id="inicio" className="hero-section" ref={sectionRef}>
        <HeroBackgroundVideos />
        <Starfield variant="hero" />
        <SectionBackdrop variant="hero" showGrid={false} showStars={false} orbsOnly />
        <div className="hero-bg-gradient" />
        <div className="hero-mesh" />
        <div className="hero-grid-dots" />

        <div className="hero-inner">
          {/* LEFT — 55% */}
          <motion.div className="hero-left"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_FAST, ease: EASE }}>

            <HeroTypingBadge />

            <h1 className="hero-h1">
              Ideas en <span className="grad">software</span><br />
              que impulsan tu éxito.
            </h1>

            <p className="hero-sub">
              Automatiza, escala y digitaliza tu negocio con sistemas hechos
              para crecer contigo — desde facturación fiscal hasta plataformas completas.
            </p>

            <div className="cta-row">
              <MagneticBtn href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.61l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.7-6.414-1.9l-.45-.281-3.123 1.047 1.047-3.123-.281-.45A9.965 9.965 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
                </svg>
                Hablar por WhatsApp
              </MagneticBtn>

              <MagneticBtn href="#servicios" className="btn-outline">
                Ver servicios →
              </MagneticBtn>
            </div>

            <div className="trust-row">
              {TRUST.map(({ emoji, label }, i) => (
                <motion.div key={label} className="trust-pill"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: .45, delay: .55 + i * .07, ease: EASE }}>
                  <span style={{ fontSize: '.85rem', lineHeight: 1 }}>{emoji}</span>{label}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — 45% Carousel */}
          <motion.div className="hero-right"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_FAST, delay: 0.1, ease: EASE }}
            onMouseMove={onFloatMove}
            onMouseLeave={onFloatLeave}>

            <div className="hero-float" ref={floatRef}>
              <div className="carousel-glow" />

              <div className="carousel-wrap">
                <AnimatePresence mode="wait">
                  {cur.logo ? (
                    <motion.div key={slide} className="logo-slide"
                      initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.06 }}
                      transition={{ duration: MOTION_FAST, ease: EASE }}
                      onClick={handleLogoClick} role="link"
                      aria-label="Visitar Instagram de Logic Code Spot" tabIndex={0}
                      onKeyDown={e => e.key === 'Enter' && handleLogoClick()}>
                      <motion.img src="/LCS.png" alt="Logic Code Spot" className="logo-slide-img"
                        animate={logoControls} style={{ transformStyle: 'preserve-3d' }} draggable={false} />
                      <span className="logo-slide-cta">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                        </svg>
                        Síguenos en Instagram
                      </span>
                    </motion.div>
                  ) : cur.href ? (
                    <motion.a
                      key={slide}
                      href={cur.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="carousel-img-link"
                      aria-label={cur.alt}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: MOTION_FAST, ease: EASE }}
                    >
                      <img
                        src={cur.src}
                        alt={cur.alt}
                        className="carousel-img"
                        loading={slide <= 1 ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={slide === 0 ? 'high' : 'auto'}
                        width={480}
                        height={640}
                        style={{ objectPosition: cur.pos }}
                        onError={(e) => {
                          const el = e.currentTarget
                          if (cur.fallback && el.src.indexOf(cur.fallback) === -1) {
                            el.src = cur.fallback
                            return
                          }
                          if (!el.dataset.fallback && cur.src.includes('Vendelette')) {
                            el.dataset.fallback = '1'
                            el.src = '/VendoraRD.webp'
                          }
                        }}
                      />
                    </motion.a>
                  ) : (
                    <motion.img key={slide} src={cur.src} alt={cur.alt}
                      className="carousel-img" loading={slide <= 1 ? 'eager' : 'lazy'}
                      decoding="async"
                      fetchPriority={slide === 0 ? 'high' : 'auto'}
                      width={480} height={640}
                      style={{ objectPosition: cur.pos }}
                      onError={(e) => {
                        const el = e.currentTarget
                        if (cur.fallback && !el.dataset.fallback) {
                          el.dataset.fallback = '1'
                          el.src = cur.fallback
                        }
                      }}
                      initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: MOTION_FAST, ease: EASE }} />
                  )}
                </AnimatePresence>
                <div className="carousel-shine" />
                <div className="progress-wrap">
                  <div ref={progressEl} className="progress-fill" style={{ width: '0%' }} />
                </div>
              </div>

              <div className="slide-dots">
                {SLIDES.map((_, i) => (
                  <div key={i} className={`slide-dot${i === slide ? ' active' : ''}`} style={{ width: i === slide ? 24 : 8 }} />
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.p key={slide} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }} transition={{ duration: .35, ease: EASE }}
                  style={{ textAlign: 'center', marginTop: '.5rem', fontSize: '.8rem', color: 'rgba(255,255,255,.38)', letterSpacing: '.02em' }}>
                  {cur.alt}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <div className="bottom-fade" />
      </section>
    </>
  )
}