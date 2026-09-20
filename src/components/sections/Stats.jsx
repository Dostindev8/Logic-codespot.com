import { useState, useEffect, useRef } from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import BrandGlowBackground from '../ui/BrandGlowBackground'

const STATS = [
  { end: 5, suffix: '+', label: 'Años de experiencia', icon: '🏆', color: '#4fb3e8', count: true },
  { end: 20, suffix: '+', label: 'Proyectos completados', icon: '🚀', color: '#7ed957', count: true },
  { end: 98, suffix: '%', label: 'Clientes satisfechos', icon: '⭐', color: '#f59e0b', count: true },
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
      <BrandGlowBackground variant="stats" intensity={0.55} showRing showFloor />
      <style>{`
        .impact-stats { background: #060e1e; }
        .impact-eyebrow-line {
          display: block; width: 48px; height: 2px; margin: 0.75rem auto 0;
          background: linear-gradient(90deg, #4fb3e8, #7ed957); border-radius: 2px;
        }
        .stats-grid {
          display: grid; grid-template-columns: 1fr; gap: 1rem;
          max-width: 1080px; margin: 0 auto;
        }
        @media (min-width: 480px) { .stats-grid { grid-template-columns: 1fr 1fr; gap: 1.25rem; } }
        @media (min-width: 900px) { .stats-grid { grid-template-columns: repeat(4, 1fr); gap: 1.5rem; } }
        .stat-card {
          position: relative; text-align: center;
          padding: clamp(1.75rem, 3vw, 2.75rem) clamp(1rem, 2vw, 1.5rem);
          border-radius: 18px;
          background: rgba(8, 16, 36, 0.72);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: transform 0.4s var(--ease-out-expo), box-shadow 0.4s, border-color 0.4s;
          overflow: hidden;
        }
        .stat-card::after {
          content: ''; position: absolute; left: 12%; right: 12%; bottom: 0; height: 2px;
          background: linear-gradient(90deg, transparent, var(--accent), transparent);
          opacity: 0.55;
        }
        .stat-card:hover {
          transform: translateY(-4px);
          border-color: color-mix(in srgb, var(--accent) 40%, transparent);
          box-shadow: 0 20px 48px rgba(0,0,0,0.35), 0 0 32px color-mix(in srgb, var(--accent) 18%, transparent);
        }
        @media (prefers-reduced-motion: reduce) {
          .stat-card:hover { transform: none; }
        }
        .stat-icon {
          font-size: clamp(1.5rem, 3vw, 2rem); margin-bottom: 0.75rem; display: block;
        }
        .stat-number {
          font-family: var(--font-heading); font-size: clamp(2.1rem, 4.5vw, 2.85rem);
          font-weight: 800; letter-spacing: -0.03em;
          display: block; margin-bottom: 0.35rem;
        }
        .stat-label {
          font-size: clamp(0.6875rem, 1.2vw, 0.8125rem); font-weight: 500;
          color: rgba(255,255,255,0.62);
          font-family: var(--font-heading); letter-spacing: 0.02em;
        }
      `}</style>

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
