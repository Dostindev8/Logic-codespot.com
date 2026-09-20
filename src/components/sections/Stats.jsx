import { useState, useEffect, useRef } from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import SectionBackdrop from '../ui/SectionBackdrop'

const stats = [
  { end: 5, suffix: '+', label: 'Años de experiencia', icon: '🏆', color: '#3b82f6' },
  { end: 20, suffix: '+', label: 'Proyectos completados', icon: '🚀', color: '#10b981' },
  { end: 98, suffix: '%', label: 'Clientes satisfechos', icon: '⭐', color: '#f59e0b' },
  { end: 24, suffix: '/7', label: 'Sistemas operando', icon: '⚡', color: '#3b82f6' },
]

function Counter({ end, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current; if (!el) return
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
    <section id="stats" className="relative overflow-hidden section-spacing">
      <SectionBackdrop variant="stats" />
      <style>{`
        .stats-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem;
          max-width: 960px; margin: 0 auto;
        }
        @media (min-width: 768px) { .stats-grid { grid-template-columns: repeat(4, 1fr); gap: 2rem; } }
        .stat-card {
          position: relative; text-align: center;
          padding: clamp(2.5rem, 4vw, 3.5rem) clamp(1.25rem, 2vw, 2rem);
          border-radius: 20px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          transition: all 0.4s var(--ease-out-expo);
          overflow: hidden;
        }
        .stat-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
          border-radius: 20px 20px 0 0;
          opacity: 0; transition: opacity 0.4s;
        }
        .stat-card:hover {
          border-color: rgba(59,130,246,0.2);
          transform: translateY(-4px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.3);
        }
        .stat-card:hover::before { opacity: 1; }
        .stat-icon {
          font-size: clamp(1.5rem, 3vw, 2rem); margin-bottom: clamp(0.625rem, 1.5vw, 1rem);
          display: block;
        }
        .stat-number {
          font-family: var(--font-heading); font-size: clamp(2.25rem, 5vw, 3rem);
          font-weight: 800; letter-spacing: -0.03em;
          display: block; margin-bottom: clamp(0.25rem, 0.5vw, 0.5rem);
        }
        .stat-label {
          font-size: clamp(0.6875rem, 1.2vw, 0.8125rem); font-weight: 500;
          color: var(--text-dim);
          font-family: var(--font-heading); letter-spacing: 0.02em;
        }
      `}</style>

      <div className="container-xl relative z-10">
        <div ref={headerRef} className={`text-center mb-28 lg:mb-36 sa ${headerVisible ? 'in' : ''}`}>
          <span className="section-eyebrow">NUESTRO IMPACTO</span>
          <h2 className="section-title">
            Números que hablan{' '}
            <span className="gradient-text">por nosotros</span>
          </h2>
        </div>

        <div className="stats-grid">
          {stats.map(({ end, suffix, label, icon, color }) => (
            <div key={label} className="stat-card" style={{ '--accent': color }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${color}, ${color}88)`, opacity: 0, transition: 'opacity 0.4s' }}
                className="stat-bar-top" />
              <span className="stat-icon">{icon}</span>
              <span className="stat-number" style={{ color }}>
                <Counter end={end} suffix={suffix} />
              </span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
