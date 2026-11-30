import { useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { HERO_COPY, WA } from '../../config/site'
import SectionBackdrop from '../ui/SectionBackdrop'
import Starfield from '../ui/Starfield'
import HeroBackgroundVideos from '../ui/HeroBackgroundVideos'

const EASE = [0.16, 1, 0.3, 1]
const MOTION_FAST = 0.55

const TRUST_ICONS = {
  check: '✓',
  lock: '🔒',
  bolt: '⚡',
  heart: '🤝',
}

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
 * Hero — copy + CTAs left; founder photo LCP right (≥900px).
 */
export default function Hero() {
  const photoAlt =
    'Dostin Santana, fundador de Logic Code Spot, en su espacio de trabajo'

  return (
    <>
      <style>{`
        .hero-section {
          position: relative;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          overflow-x: clip;
          overflow-y: hidden;
          background: #060e1e;
          padding-top: calc(var(--header-h, 5rem) + env(safe-area-inset-top, 0px));
        }
        .hero-section .hero-bg-videos-wrap {
          position: absolute;
          inset: 0;
          z-index: 2;
          opacity: 0.14;
          pointer-events: none;
        }
        .hero-section .section-backdrop { z-index: 3; opacity: 0.35; }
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
          position: absolute; inset: 0; z-index: 5; pointer-events: none; opacity: 0.28;
          background:
            radial-gradient(ellipse 80% 50% at 20% 40%, rgba(30,64,175,0.20), transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 60%, rgba(34,197,94,0.12), transparent 50%);
          animation: meshShift 24s ease-in-out infinite;
        }
        @keyframes meshShift {
          0%   { transform: scale(1) translate(0,0); }
          50%  { transform: scale(1.05) translate(-2%,3%); }
          100% { transform: scale(1) translate(2%,-2%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-mesh { animation: none; }
        }
        .hero-inner {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          padding: clamp(2rem, 5vw, 3.5rem) clamp(1.25rem, 4.5vw, 2rem) clamp(4rem, 8vw, 6rem);
          position: relative;
          z-index: 10;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }
        @media (min-width: 900px) {
          .hero-inner {
            flex-direction: row;
            align-items: center;
            gap: clamp(2rem, 4vw, 3.5rem);
          }
        }
        .hero-left {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          width: 100%;
          min-width: 0;
          flex: 1 1 0;
        }
        @media (min-width: 900px) {
          .hero-left { align-items: flex-start; text-align: left; max-width: 34rem; }
        }
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: .5rem;
          font-size: clamp(0.625rem, 2.8vw, 0.75rem); font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
          color: #93c5fd; background: rgba(30,64,175,0.18);
          border: 1px solid rgba(59,130,246,0.35); border-radius: 999px;
          padding: .4rem clamp(0.85rem, 3vw, 1rem); margin-bottom: 1.75rem;
          font-family: var(--font-heading);
          max-width: 100%; width: fit-content;
          line-height: 1.35; box-sizing: border-box;
        }
        .eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%; background: #22c55e; flex-shrink: 0;
          box-shadow: 0 0 6px rgba(34,197,94,.8);
          animation: pulseDot 2s ease-in-out infinite;
        }
        @keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.7)} }
        .hero-h1 {
          font-family: var(--font-heading);
          font-size: clamp(2.35rem, 5.5vw, 3.75rem); font-weight: 800;
          line-height: 1.05; letter-spacing: -.042em; color: #fff; margin-bottom: 1.5rem;
          text-shadow: 0 2px 24px rgba(0,0,0,0.35);
        }
        .hero-h1 .grad {
          color: #22c55e;
          background: none;
          -webkit-text-fill-color: #4ade80;
        }
        .hero-sub {
          font-size: clamp(.95rem, 1.5vw, 1.0625rem); line-height: 1.75;
          color: rgba(237,237,237,.82); max-width: 36rem; margin-bottom: 2.25rem;
          letter-spacing: -0.01em;
        }
        .cta-row { display: flex; flex-direction: column; gap: 1rem; width: 100%; margin-bottom: 2rem; }
        @media (min-width: 480px) {
          .cta-row { flex-direction: row; width: auto; flex-wrap: wrap; }
        }
        @media (max-width: 479px) {
          .cta-row .btn-wa, .cta-row .btn-outline { width: 100%; }
        }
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
        .trust-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: .65rem;
          width: 100%;
          max-width: 22rem;
        }
        @media (min-width: 900px) {
          .trust-row {
            display: flex;
            flex-wrap: wrap;
            justify-content: flex-start;
            gap: .75rem 1rem;
            max-width: none;
          }
        }
        .trust-pill {
          display:flex; align-items:center; justify-content: center; gap:.4rem; padding:.45rem .85rem;
          border-radius:999px; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);
          font-size:.75rem; font-weight:500; color:rgba(255,255,255,.78);
        }
        .hero-right {
          position: relative;
          width: 100%;
          flex: 1 1 0;
          min-width: 0;
          max-width: 520px;
          margin: 0 auto;
        }
        @media (min-width: 900px) {
          .hero-right { margin: 0; max-width: none; }
        }
        .hero-photo-frame {
          position: relative;
          border-radius: clamp(18px, 3vw, 24px);
          overflow: hidden;
          aspect-ratio: 4 / 5;
          max-height: min(72dvh, 560px);
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow: 0 28px 80px rgba(0,0,0,0.55), 0 0 48px rgba(34,197,94,0.08);
        }
        .hero-photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 18%;
          display: block;
        }
        .hero-photo-scrim {
          position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(
            90deg,
            rgba(6, 14, 30, 0.72) 0%,
            rgba(6, 14, 30, 0.28) 38%,
            rgba(6, 14, 30, 0.08) 62%,
            rgba(6, 14, 30, 0.22) 100%
          );
        }
        .hero-neon-rd {
          position: absolute;
          bottom: clamp(1rem, 4vw, 1.75rem);
          right: clamp(1rem, 4vw, 1.5rem);
          left: auto;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: clamp(1.1rem, 3.2vw, 1.65rem);
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #4ade80;
          text-shadow:
            0 0 8px rgba(74, 222, 128, 0.95),
            0 0 22px rgba(34, 197, 94, 0.75),
            0 0 42px rgba(34, 197, 94, 0.45);
          pointer-events: none;
          z-index: 2;
        }
        .bottom-fade {
          position:absolute; bottom:0; left:0; right:0; height:120px;
          background:linear-gradient(transparent, rgba(6,14,30,0.92)); pointer-events:none; z-index:5;
        }
      `}</style>

      <section id="inicio" className="hero-section">
        <div className="hero-bg-videos-wrap" aria-hidden="true">
          <HeroBackgroundVideos />
        </div>
        <Starfield variant="hero" />
        <SectionBackdrop variant="hero" showGrid={false} showStars={false} orbsOnly />
        <div className="hero-bg-gradient" />
        <div className="hero-mesh" />

        <div className="hero-inner">
          <motion.div
            className="hero-left"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_FAST, ease: EASE }}
          >
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{HERO_COPY.badge}</span>
            </div>

            <h1 className="hero-h1">
              {HERO_COPY.titleBefore}
              <span className="grad">{HERO_COPY.titleAccent}</span>
              {HERO_COPY.titleAfter}
            </h1>

            <p className="hero-sub">{HERO_COPY.sub}</p>

            <div className="cta-row">
              <MagneticBtn
                href={WA.hello}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" style={{ flexShrink: 0 }} aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.61l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.7-6.414-1.9l-.45-.281-3.123 1.047 1.047-3.123-.281-.45A9.965 9.965 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
                </svg>
                {HERO_COPY.ctaPrimary}
              </MagneticBtn>

              <MagneticBtn href="#servicios" className="btn-outline">
                {HERO_COPY.ctaSecondary}
              </MagneticBtn>
            </div>

            <div className="trust-row">
              {HERO_COPY.trust.map(({ icon, label }, i) => (
                <motion.div
                  key={label}
                  className="trust-pill"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.55 + i * 0.07, ease: EASE }}
                >
                  <span style={{ fontSize: '.85rem', lineHeight: 1 }} aria-hidden="true">
                    {TRUST_ICONS[icon] ?? '✓'}
                  </span>
                  {label}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="hero-right"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_FAST, delay: 0.08, ease: EASE }}
          >
            <div className="hero-photo-frame">
              <img
                src={HERO_COPY.photo}
                alt={photoAlt}
                width={640}
                height={800}
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero-photo-scrim" aria-hidden="true" />
              <span className="hero-neon-rd" aria-hidden="true">
                HECHO EN RD
              </span>
            </div>
          </motion.div>
        </div>

        <div className="bottom-fade" />
      </section>
    </>
  )
}