import { useEffect, useRef, useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { WHATSAPP_HELLO } from '../../config/constants'
import SectionBackdrop from '../ui/SectionBackdrop'
import Starfield from '../ui/Starfield'
import HeroTypingBadge from '../ui/HeroTypingBadge'
import HeroBackgroundVideos from '../ui/HeroBackgroundVideos'
import Parallax from '../motion/Parallax'

const EASE = [0.16, 1, 0.3, 1]
const MOTION_FAST = 0.55

const TRUST = [
  { emoji: '✓', label: '100% DGII' },
  { emoji: '🔒', label: 'Seguro' },
  { emoji: '⚡', label: 'Soporte 8am–5pm' },
  { emoji: '🤝', label: 'Confidencial' },
]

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
    const el = ref.current
    if (!el || reducedRef.current) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left - r.width / 2) * 0.2
    const y = (e.clientY - r.top - r.height / 2) * 0.2
    el.style.transform = `translate(${x}px,${y}px) scale(1.02)`
  }, [])
  const onLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = 'translate(0,0) scale(1)'
  }, [])

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transition: 'transform 0.3s var(--ease-out-expo)', display: 'inline-flex' }}
      {...props}
    >
      {children}
    </a>
  )
}

/**
 * Hero — copy + CTAs over sequential dual-video background (no image carousel).
 */
export default function Hero() {
  const reduceMotion = useReducedMotion()
  return (
    <>
      <style>{`
        .hero-section {
          position: relative; min-height: 100svh; display: flex; align-items: center;
          overflow-x: clip; overflow-y: hidden;
          background: #060e1e;
        }
        .hero-section .section-backdrop { z-index: 3; opacity: 0.42; }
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
          width: 100%; max-width: 920px; margin: 0 auto;
          padding: 10rem clamp(1.25rem, 4.5vw, 2rem) 7rem;
          position: relative; z-index: 10;
          box-sizing: border-box;
        }
        @media (min-width: 1024px) {
          .hero-inner { padding: 12rem 2rem 8rem; }
        }
        @media (max-width: 1279px) {
          .hero-inner { padding-right: max(5rem, calc(env(safe-area-inset-right, 0px) + 4.5rem)); }
        }
        .hero-left {
          display: flex; flex-direction: column; align-items: center; text-align: center;
          width: 100%; max-width: 100%; min-width: 0;
        }
        @media (min-width: 900px) {
          .hero-left { align-items: flex-start; text-align: left; max-width: 40rem; }
        }
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: .5rem;
          font-size: clamp(0.625rem, 2.8vw, 0.75rem); font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
          color: #93c5fd; background: rgba(30,64,175,0.18);
          border: 1px solid rgba(59,130,246,0.35); border-radius: 999px;
          padding: .4rem clamp(0.85rem, 3vw, 1rem); margin-bottom: 2.5rem;
          font-family: var(--font-heading);
          max-width: min(100%, 36rem); width: fit-content;
          line-height: 1.35; box-sizing: border-box;
        }
        .hero-eyebrow-text { display: inline-flex; align-items: center; min-width: 0; max-width: 100%; }
        .hero-eyebrow-typed { color: #93c5fd; opacity: 1; white-space: normal; word-break: break-word; }
        @media (min-width: 480px) { .hero-eyebrow-typed { white-space: nowrap; } }
        .hero-eyebrow-cursor {
          display: inline-block; width: 2px; height: 0.95em; margin-left: 3px; flex-shrink: 0;
          background: #4ade80; border-radius: 1px;
          box-shadow: 0 0 6px rgba(74, 222, 128, 0.75);
          animation: heroCursorBlink 1.05s ease-in-out infinite;
        }
        @keyframes heroCursorBlink {
          0%, 45% { opacity: 1; } 50%, 95% { opacity: 0; } 100% { opacity: 1; }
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
        .hero-line { display: block; }
        @media (prefers-reduced-motion: no-preference) {
          .hero-line { animation: heroLineIn 0.48s cubic-bezier(0.16, 1, 0.3, 1) both; }
          .hero-line:nth-child(2) { animation-delay: 0.1s; }
        }
        @keyframes heroLineIn {
          from { transform: translateY(14px); opacity: 0.2; }
          to { transform: none; opacity: 1; }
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
          transition: box-shadow 0.35s var(--ease-out-expo), background 0.35s, border-color 0.35s, filter 0.35s;
        }
        .btn-outline:hover, .btn-outline:focus-visible {
          background: rgba(30,64,175,.22); border-color: rgba(59,130,246,.55);
          box-shadow: 0 10px 32px rgba(30,64,175,.28);
          filter: brightness(1.05);
        }
        .trust-row { display:flex; flex-wrap:wrap; justify-content:center; gap:.85rem; }
        @media (min-width:900px) { .trust-row { justify-content:flex-start; gap: .75rem 1rem; } }
        .trust-pill {
          display:flex; align-items:center; gap:.4rem; padding:.4rem 1rem;
          border-radius:999px; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);
          font-size:.75rem; font-weight:500; color:rgba(255,255,255,.78);
          transition: transform 0.3s var(--ease-out-expo), box-shadow 0.3s, border-color 0.3s, background 0.3s;
        }
        .trust-pill:hover, .trust-pill:focus-visible {
          transform: translateY(-2px);
          border-color: rgba(255,255,255,.16);
          background: rgba(255,255,255,.06);
          box-shadow: 0 8px 22px rgba(0,0,0,.28);
        }
        @media (prefers-reduced-motion: reduce) {
          .trust-pill:hover, .trust-pill:focus-visible { transform: none; }
        }
        .hero-neon-rd {
          display: inline-flex; align-items: center; gap: .6rem;
          margin-top: 2.25rem;
          font-family: var(--font-heading); font-weight: 800;
          font-size: clamp(.95rem, 2.6vw, 1.25rem); letter-spacing: .16em;
          color: #4ade80;
          text-shadow: 0 0 8px rgba(74,222,128,.9), 0 0 22px rgba(34,197,94,.6);
          pointer-events: none; user-select: none;
        }
        .hero-neon-rd svg { width: 1.6em; height: auto; border-radius: 2px; box-shadow: 0 0 12px rgba(74,222,128,.35); }
        .bottom-fade {
          position:absolute; bottom:0; left:0; right:0; height:120px;
          background:linear-gradient(transparent, rgba(6,14,30,0.92)); pointer-events:none; z-index:5;
        }
      `}</style>

      <section id="inicio" className="hero-section">
        <Parallax className="hero-parallax" speed={0.08}>
          <HeroBackgroundVideos />
        </Parallax>
        <Starfield variant="hero" />
        <SectionBackdrop variant="hero" showGrid={false} showStars={false} orbsOnly />
        <div className="hero-bg-gradient" />
        <div className="hero-mesh" />
        <div className="hero-grid-dots" />

        <div className="hero-inner">
          <motion.div
            className="hero-left"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : MOTION_FAST, ease: EASE }}
          >
            <HeroTypingBadge />

            <h1 className="hero-h1">
              <span className="hero-line">Ideas en <span className="grad">software</span></span>
              <span className="hero-line">que impulsan tu éxito.</span>
            </h1>

            <p className="hero-sub">
              Automatiza, escala y digitaliza tu negocio con sistemas hechos
              para crecer contigo — desde facturación fiscal hasta plataformas completas.
            </p>

            <div className="cta-row">
              <MagneticBtn href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" style={{ flexShrink: 0 }} aria-hidden="true">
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
                <motion.div
                  key={label}
                  className="trust-pill"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.55 + i * 0.07, ease: EASE }}
                >
                  <span style={{ fontSize: '.85rem', lineHeight: 1 }}>{emoji}</span>
                  {label}
                </motion.div>
              ))}
            </div>

            <div className="hero-neon-rd" aria-hidden="true">
              HECHO EN RD
              <svg viewBox="0 0 30 20">
                <rect width="30" height="20" fill="#fff" />
                <rect width="13" height="8" fill="#002d62" />
                <rect x="17" width="13" height="8" fill="#ce1126" />
                <rect y="12" width="13" height="8" fill="#ce1126" />
                <rect x="17" y="12" width="13" height="8" fill="#002d62" />
              </svg>
            </div>
          </motion.div>
        </div>

        <div className="bottom-fade" />
      </section>
    </>
  )
}
