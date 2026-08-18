import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { FACTP_URL } from '../../config/constants'
import SectionBackdrop from '../ui/SectionBackdrop'

/* ─── Typing text hook ─── */
function useTypingText(phrases, { speed = 60, pause = 2200, deleteSpeed = 35 } = {}) {
  const [displayed, setDisplayed] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIndex]
    let timeout

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), speed)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), deleteSpeed)
    } else if (deleting && charIndex === 0) {
      setDeleting(false)
      setPhraseIndex((i) => (i + 1) % phrases.length)
    }

    setDisplayed(current.slice(0, charIndex))
    return () => clearTimeout(timeout)
  }, [charIndex, deleting, phraseIndex, phrases, speed, pause, deleteSpeed])

  return displayed
}

/* ─── Features list ─── */
const features = [
  { icon: '✅', text: 'Facturación Electrónica NCF' },
  { icon: '📊', text: 'Reportes 606 · 607 · 608 · 609 DGII' },
  { icon: '📱', text: 'Acceso Web y Móvil 24/7' },
  { icon: '👥', text: 'Multiusuario con Roles' },
  { icon: '📋', text: 'Cotizaciones y Facturas' },
  { icon: '🔒', text: 'Seguridad Garantizada' },
]

/* ─── Animation variants ─── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
})

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const featureItem = {
  hidden: { opacity: 0, x: -18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

/* ─── Stat badge ─── */
function StatBadge({ value, label, delay }) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className="flex flex-col items-center justify-center rounded-2xl px-5 py-4 text-center"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.09)',
        backdropFilter: 'blur(10px)',
        minWidth: '110px',
      }}
    >
      <span className="text-2xl font-bold text-white" style={{ letterSpacing: '-0.03em' }}>
        {value}
      </span>
      <span className="text-xs text-white/50 mt-0.5 font-medium">{label}</span>
    </motion.div>
  )
}

/* ─── Main component ─── */
export default function FactP() {
  // Removed typing effect for structural stability
  // Static text is used instead below.

  return (
    <section
      id="factp"
      className="relative overflow-hidden"
      style={{
        padding: 'clamp(7rem, 12vw, 10rem) 0',
      }}
    >
      <SectionBackdrop variant="factp" />
      {/* ── Ambient glow blobs ── */}
      <div
        className="pointer-events-none absolute"
        style={{
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.10) 0%, transparent 70%)',
          top: '-20%',
          left: '-10%',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="pointer-events-none absolute"
        style={{
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)',
          bottom: '-10%',
          right: '-8%',
          filter: 'blur(50px)',
        }}
      />

      {/* ── Subtle grid pattern ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 100%)',
        }}
      />

      <div className="container-xl relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ══ LEFT: Copy ══ */}
          <div className="flex flex-col">
            {/* Badge */}
            <motion.div {...fadeUp(0)} className="mb-10 w-fit">
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-widest uppercase"
                style={{
                  background: 'rgba(59,130,246,0.13)',
                  border: '1px solid rgba(59,130,246,0.28)',
                  color: '#93c5fd',
                  letterSpacing: '0.1em',
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: '#60a5fa',
                    display: 'inline-block',
                    boxShadow: '0 0 6px #60a5fa',
                    animation: 'pulse 2s ease-in-out infinite',
                  }}
                />
                Producto Estrella
              </span>
            </motion.div>
            <br />

            {/* Headline */}
            <motion.div {...fadeUp(0.05)} className="mb-10">
              <h2
                className="font-bold text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}
              >
                FactP
              </h2>
              <div
                className="font-bold leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.4rem, 5vw, 3.5rem)',
                  letterSpacing: '-0.03em',
                  background: 'linear-gradient(90deg, #60a5fa 0%, #34d399 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  minHeight: '1.2em',
                }}
              >
                Facturación Inteligente
              </div>
            </motion.div>

            {/* Divider */}
            <motion.div
              {...fadeUp(0.1)}
              style={{ height: 1, background: 'linear-gradient(90deg, rgba(59,130,246,0.4), transparent)', marginBottom: '1.75rem', width: '60%' }}
            />

            {/* Description */}
            <motion.p
              {...fadeUp(0.13)}
              className="text-white/65 leading-relaxed mb-14"
              style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)', maxWidth: 480 }}
            >
              El sistema de facturación más completo de República Dominicana.
              100% conforme con la DGII, diseñado para que tu negocio funcione
              sin fricciones desde cualquier dispositivo.
            </motion.p>
            <br />

            <motion.div
              {...fadeUp(0.16)}
              className="flex flex-wrap gap-5"
              style={{ marginBottom: 'clamp(3rem, 5vw, 4rem)' }}
            >
              <StatBadge value="100%" label="DGII Conforme" delay={0.18} />
              <StatBadge value="8–5pm" label="Soporte activo" delay={0.21} />
              <StatBadge value="NCF" label="Autorizado" delay={0.24} />
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
              style={{ marginBottom: 'clamp(3.5rem, 6vw, 4.5rem)' }}
            >
              {features.map((f) => (
                <motion.div
                  key={f.text}
                  variants={featureItem}
                  className="flex items-center gap-4 rounded-xl px-5 py-4"
                  style={{
                    background: 'rgba(255,255,255,0.035)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    backdropFilter: 'blur(8px)',
                    transition: 'border-color 0.2s ease, background 0.2s ease',
                  }}
                  whileHover={{
                    background: 'rgba(59,130,246,0.08)',
                    borderColor: 'rgba(59,130,246,0.22)',
                  }}
                >
                  <span className="text-base shrink-0">{f.icon}</span>
                  <span className="text-sm text-white/85 font-medium">{f.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA row */}
            <motion.div {...fadeUp(0.28)} className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <a
                href={FACTP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group factp-btn"
              >
                <span className="factp-btn__spin" />
                <span className="factp-btn__inner">
                  Probar FactP Ahora
                  <svg className="factp-btn__arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
              <style>{`
                .factp-btn {
                  position: relative;
                  display: inline-flex;
                  align-items: center;
                  border-radius: 9999px;
                  padding: 2px;
                  background: rgba(255, 255, 255, 0.05);
                  text-decoration: none;
                  flex-shrink: 0;
                  overflow: hidden;
                  transition: transform 0.2s ease, box-shadow 0.2s ease;
                }
                .factp-btn:hover {
                  transform: translateY(-2px);
                  box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.4);
                }
                .factp-btn__spin {
                  position: absolute;
                  top: 50%;
                  left: 50%;
                  width: 250%;
                  aspect-ratio: 1;
                  background: conic-gradient(from 90deg at 50% 50%, rgba(59, 130, 246, 0) 0%, rgba(59, 130, 246, 0) 70%, #34d399 85%, #3b82f6 100%);
                  animation: spin-border 2.5s linear infinite;
                  transform-origin: center center;
                }
                .factp-btn:hover .factp-btn__spin,
                .factp-btn:focus .factp-btn__spin,
                .factp-btn:active .factp-btn__spin {
                  animation-play-state: paused;
                }
                .factp-btn__inner {
                  position: relative;
                  z-index: 1;
                  display: inline-flex;
                  align-items: center;
                  gap: 8px;
                  border-radius: 9999px;
                  padding: 0.75rem 1.75rem;
                  background: linear-gradient(135deg, #1a0a3a 0%, #0f1535 100%);
                  font-size: 0.875rem;
                  font-weight: 700;
                  color: #fff;
                  transition: background 0.25s ease;
                  white-space: nowrap;
                }
                .factp-btn:hover .factp-btn__inner {
                  background: linear-gradient(135deg, #2d1060 0%, #1a1f50 100%);
                }
                .factp-btn__arrow {
                  width: 16px;
                  height: 16px;
                  transition: transform 0.2s ease;
                }
                .factp-btn:hover .factp-btn__arrow {
                  transform: translateX(4px);
                }
                @keyframes spin-border {
                  0% { transform: translate(-50%, -50%) rotate(0deg); }
                  100% { transform: translate(-50%, -50%) rotate(360deg); }
                }
              `}</style>

              <div
                className="inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold text-emerald-400"
                style={{
                  background: 'rgba(16,185,129,0.07)',
                  border: '1px solid rgba(16,185,129,0.18)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full bg-emerald-400"
                  style={{ boxShadow: '0 0 6px #34d399', animation: 'pulse 2s ease-in-out infinite' }}
                />
                Sistema activo y disponible
              </div>
            </motion.div>
          </div>

          {/* ══ RIGHT: Image mockup ══ */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Glow behind card */}
            <div
              className="absolute pointer-events-none"
              style={{
                inset: '-20px',
                borderRadius: 32,
                background: 'linear-gradient(135deg,rgba(59,130,246,0.15),rgba(16,185,129,0.06))',
                filter: 'blur(40px)',
              }}
            />

            {/* Main image card */}
            <div className="relative w-full max-w-[480px]">
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  background: '#070916',
                  boxShadow: '0 32px 72px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)',
                  aspectRatio: '9/16',
                  maxHeight: 580,
                }}
              >
                <img
                  src="/image2.webp"
                  alt="FactP Sistema de Facturación"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    display: 'block',
                  }}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = '1'
                      e.currentTarget.src = '/image2.jpeg'
                    }
                  }}
                />
                {/* Gradient overlays */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to bottom, #070916 0%, transparent 18%, transparent 72%, #070916 100%)',
                  }}
                />
                
                {/* Snake Border 1 */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 10 }}>
                  <rect 
                    x="0" y="0" width="100%" height="100%" rx="16" 
                    fill="none" stroke="url(#snake-grad-1)" strokeWidth="3"
                    className="snake-path-1"
                    pathLength="100"
                  />
                  <defs>
                    <linearGradient id="snake-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#34d399" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* LCS Brand badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute top-4 left-4 flex items-center gap-2 rounded-xl px-3 py-2"
                style={{
                  background: 'rgba(7,9,22,0.85)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(12px)',
                  zIndex: 4,
                }}
              >
                <img
                  src="/LCS.png"
                  alt="LCS"
                  style={{
                    width: 22,
                    height: 22,
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 0 5px rgba(59,130,246,0.6))',
                  }}
                />
                <span className="text-xs font-bold text-white">Logic Code Spot</span>
              </motion.div>

              {/* Floating mobile preview — moved slightly inward on mobile to prevent overflow */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="absolute bottom-10 right-[-8px] sm:right-[-28px] w-24 sm:w-28 lg:w-32"
                style={{ zIndex: 5 }}
              >
                <div
                  className="rounded-2xl overflow-hidden relative"
                  style={{
                    background: '#070916',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
                    border: '2px solid rgba(255,255,255,0.1)',
                    aspectRatio: '9/16',
                  }}
                >
                  <img
                    src="/image4.webp"
                    alt="FactP en móvil"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      display: 'block',
                    }}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      if (!e.currentTarget.dataset.fallback) {
                        e.currentTarget.dataset.fallback = '1'
                        e.currentTarget.src = '/image4.jpeg'
                      }
                    }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(to bottom, #070916 0%, transparent 20%, transparent 75%, #070916 100%)',
                    }}
                  />
                  
                  {/* Snake Border 2 */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 10 }}>
                    <rect 
                      x="0" y="0" width="100%" height="100%" rx="16" 
                      fill="none" stroke="url(#snake-grad-2)" strokeWidth="3"
                      className="snake-path-2"
                      pathLength="100"
                    />
                    <defs>
                      <linearGradient id="snake-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </motion.div>

              {/* Floating DGII reports badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute top-20 left-[-14px] sm:left-[-22px] hidden sm:flex items-center gap-2.5 rounded-xl px-3 py-2.5"
                style={{
                  background: 'rgba(7,9,22,0.9)',
                  border: '1px solid rgba(59,130,246,0.22)',
                  backdropFilter: 'blur(12px)',
                  zIndex: 5,
                }}
              >
                <span style={{ fontSize: 18 }}>📄</span>
                <div>
                  <p className="text-xs font-bold text-white leading-tight m-0">Reportes DGII</p>
                  <p className="text-[10px] m-0" style={{ color: '#60a5fa' }}>606 · 607 · 608 · 609</p>
                </div>
              </motion.div>

              {/* NCF badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute bottom-24 left-[-14px] sm:left-[-22px] hidden sm:flex items-center gap-2 rounded-xl px-3 py-2"
                style={{
                  background: 'rgba(16,185,129,0.1)',
                  border: '1px solid rgba(16,185,129,0.25)',
                  backdropFilter: 'blur(12px)',
                  zIndex: 5,
                }}
              >
                <span
                  className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"
                  style={{ boxShadow: '0 0 6px #34d399' }}
                />
                <span className="text-xs font-bold text-emerald-400">NCF Activo</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── CSS keyframes ── */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        .snake-path-1 {
          stroke-dasharray: 25 75;
          stroke-dashoffset: 130;
          stroke-linecap: round;
          animation: snake1 8s infinite cubic-bezier(0.3, 0, 0.2, 1);
        }
        .snake-path-2 {
          stroke-dasharray: 25 75;
          stroke-dashoffset: 130;
          stroke-linecap: round;
          animation: snake2 8s infinite cubic-bezier(0.3, 0, 0.2, 1);
        }
        @keyframes snake1 {
          0% { stroke-dashoffset: 130; opacity: 0; }
          5% { opacity: 1; }
          40% { stroke-dashoffset: -30; opacity: 1; }
          45% { opacity: 0; }
          100% { stroke-dashoffset: -30; opacity: 0; }
        }
        @keyframes snake2 {
          0% { stroke-dashoffset: 130; opacity: 0; }
          45% { stroke-dashoffset: 130; opacity: 0; }
          50% { opacity: 1; }
          85% { stroke-dashoffset: -30; opacity: 1; }
          90% { opacity: 0; }
          100% { stroke-dashoffset: -30; opacity: 0; }
        }
      `}</style>
    </section>
  )
}