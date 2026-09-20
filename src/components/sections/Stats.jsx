import { useState, useEffect, useRef } from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const STATS = [
  { end: 5, suffix: '+', label: 'Años de experiencia', icon: '🏆', color: '#4fb3e8', count: true },
  { end: 20, suffix: '+', label: 'Proyectos completados', icon: '🚀', color: '#7ed957', count: true },
  { end: 98, suffix: '%', label: 'Clientes satisfechos', icon: '⭐', color: '#f5c542', count: true },
  { end: null, display: '24/7', label: 'Sistemas operando', icon: '⚡', color: '#4fb3e8', count: false },
]

function Counter({ end, suffix, duration = 1400 }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        setStarted(true)
        obs.disconnect()
      }
    }, { threshold: 0.4 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setCount(end)
      return
    }
    const start = performance.now()
    let raf
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(ease * end))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [started, end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Stats() {
  const [headerRef, headerVisible] = useScrollAnimation()

  return (
    <section id="stats" className="relative overflow-hidden section-spacing impact-stats">
      <style>{`
        .impact-stats { background: #060e1e; }
        .impact-photo-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
        }
        .impact-photo-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          display: block;
        }
        .impact-photo-scrim {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(6,14,30,0.45) 0%, rgba(6,14,30,0.28) 40%, rgba(6,14,30,0.55) 100%),
            radial-gradient(ellipse 70% 50% at 50% 30%, transparent 0%, rgba(6,14,30,0.35) 100%);
        }
        .impact-eyebrow-line {
          display: block;
          width: 52px;
          height: 2px;
          margin: 0.75rem auto 0;
          background: linear-gradient(90deg, #4fb3e8, #7ed957);
          border-radius: 2px;
          box-shadow: 0 0 12px rgba(79,179,232,0.5);
        }
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          max-width: 1100px;
          margin: 0 auto;
        }
        @media (min-width: 480px) {
          .stats-grid { grid-template-columns: 1fr 1fr; gap: 1.15rem; }
        }
        @media (min-width: 960px) {
          .stats-grid { grid-template-columns: repeat(4, 1fr); gap: 1.35rem; }
        }
        .stat-card {
          position: relative;
          text-align: center;
          padding: clamp(1.85rem, 3vw, 2.6rem) clamp(1rem, 2vw, 1.35rem);
          border-radius: 18px;
          background: rgba(6, 14, 30, 0.62);
          border: 1px solid transparent;
          background-clip: padding-box;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow:
            0 0 0 1px rgba(79,179,232,0.22),
            inset 0 0 0 1px rgba(126,217,87,0.08),
            0 16px 40px rgba(0,0,0,0.35);
          transition: transform 0.4s var(--ease-out-expo, cubic-bezier(0.16,1,0.3,1)), box-shadow 0.4s;
          overflow: hidden;
        }
        .stat-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(160deg, rgba(79,179,232,0.55), rgba(255,255,255,0.06) 45%, rgba(126,217,87,0.45));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
        .stat-card::after {
          content: '';
          position: absolute;
          left: 18%;
          right: 18%;
          bottom: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--accent), transparent);
          opacity: 0.65;
          box-shadow: 0 0 14px var(--accent);
        }
        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--accent) 40%, transparent),
            0 22px 48px rgba(0,0,0,0.4),
            0 0 36px color-mix(in srgb, var(--accent) 20%, transparent);
        }
        @media (prefers-reduced-motion: reduce) {
          .stat-card:hover { transform: none; }
        }
        .stat-icon {
          font-size: clamp(1.75rem, 3.2vw, 2.15rem);
          margin-bottom: 0.85rem;
          display: block;
          filter: drop-shadow(0 0 10px color-mix(in srgb, var(--accent) 45%, transparent));
        }
        .stat-number {
          font-family: var(--font-heading);
          font-size: clamp(2.15rem, 4.5vw, 2.9rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          display: block;
          margin-bottom: 0.4rem;
          text-shadow: 0 0 22px color-mix(in srgb, var(--accent) 40%, transparent);
        }
        .stat-label {
          font-size: clamp(0.7rem, 1.2vw, 0.8125rem);
          font-weight: 500;
          color: rgba(255,255,255,0.78);
          font-family: var(--font-heading);
          letter-spacing: 0.02em;
        }
      `}</style>

      <div className="impact-photo-bg" aria-hidden="true">
        <img
          src="/img/brand-mountains.jpg"
          alt=""
          width={1920}
          height={1080}
          loading="lazy"
          decoding="async"
        />
        <div className="impact-photo-scrim" />
      </div>

      <div className="container-xl relative z-10">
        <div ref={headerRef} className={`text-center mb-28 lg:mb-36 sa ${headerVisible ? 'in' : ''}`}>
          <span className="section-eyebrow">NUESTRO IMPACTO</span>
          <span className="impact-eyebrow-line" aria-hidden="true" />
          <h2 className="section-title" style={{ marginTop: '1.25rem' }}>
            Números que hablan{' '}
            <span className="gradient-text">por nosotros</span>
          </h2>
        </div>

        <div className="stats-grid">
          {STATS.map((s) => (
            <div key={s.label} className="stat-card" style={{ '--accent': s.color }}>
              <span className="stat-icon" aria-hidden="true">{s.icon}</span>
              <span className="stat-number" style={{ color: s.color }}>
                {s.count ? <Counter end={s.end} suffix={s.suffix} /> : s.display}
              </span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
