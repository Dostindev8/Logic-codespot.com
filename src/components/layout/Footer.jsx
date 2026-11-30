import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  SITE,
  EMAIL,
  FOOTER_COPY,
  WA,
  SOCIALS,
  SERVICE_SUBLINKS,
  COMPANY_LINKS,
} from '../../config/site'
import BrandGlowBackground from '../ui/BrandGlowBackground'

/* ─────────────────────────────────────────────────────────────────────────
   TYPEWRITER HOOK
───────────────────────────────────────────────────────────────────────── */
function useTypewriter(text, speed = 68, startDelay = 1400) {
  const [displayed, setDisplayed] = useState('')
  const [finished, setFinished]   = useState(false)

  useEffect(() => {
    let i = 0, intervalId
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        i += 1
        setDisplayed(text.slice(0, i))
        if (i >= text.length) { clearInterval(intervalId); setTimeout(() => setFinished(true), 3000) }
      }, speed)
    }, startDelay)
    return () => { clearTimeout(timeoutId); clearInterval(intervalId) }
  }, [text, speed, startDelay])

  return { displayed, showCursor: !finished }
}

function SocialIcon({ id }) {
  const common = { viewBox: '0 0 24 24', 'aria-hidden': true }
  switch (id) {
    case 'instagram':
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg {...common} fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      )
    case 'github':
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.111.82-.261.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.754-1.335-1.754-1.087-.744.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.604-2.665-.303-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.654 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.807 5.624-5.479 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .319.216.694.825.576C20.565 21.792 24 17.297 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg {...common} fill="currentColor">
          <path d="M23.498 6.186a2.999 2.999 0 00-2.112-2.122C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.386.564A2.999 2.999 0 00.502 6.186 31.14 31.14 0 000 12a31.14 31.14 0 00.502 5.814 2.999 2.999 0 002.112 2.122C4.5 20.5 12 20.5 12 20.5s7.5 0 9.386-.564a2.999 2.999 0 002.112-2.122A31.14 31.14 0 0024 12a31.14 31.14 0 00-.502-5.814zM9.75 15.02V8.98L15.818 12 9.75 15.02z" />
        </svg>
      )
    default:
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
  }
}

/* ─────────────────────────────────────────────────────────────────────────
   FRAMER VARIANTS
───────────────────────────────────────────────────────────────────────── */
const containerV = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }
const itemV      = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: 0.54, ease: 'easeOut' } } }

/* ─────────────────────────────────────────────────────────────────────────
   GLOBE CONSTANTS
   All positions in viewBox 0 0 220 220, globe center (110,110) radius 104
   Derived from equirectangular flat map (400×200) scaled 0.55:
     globe_x = flat_x × 0.55
     globe_y = flat_y × 0.55 + 55
───────────────────────────────────────────────────────────────────────── */

/* Simplified RD silhouette — equirectangular projection into viewBox 0 0 240 240 */
const DR_LAND_PATH = `
  M 51,67
  C 55,58 70,54 86,56
  C 98,57 108,60 112,62
  C 125,66 135,72 140,77
  C 145,80 148,81 150,82
  C 158,88 165,92 168,95
  C 178,102 185,110 185,117
  C 184,124 182,128 180,129
  C 175,127 168,125 162,124
  C 148,122 135,122 123,122
  C 110,123 102,125 98,126
  C 88,130 80,133 76,134
  C 62,138 54,141 50,143
  C 44,138 40,135 42,132
  C 44,125 48,115 52,107
  C 50,95 48,78 51,67
  Z
`

const DR_ROUTE = `
  M 123,122
  C 108,98 100,82 92,73
  C 90,68 88,62 86,56
  C 110,55 140,70 150,82
  C 165,92 178,105 185,117
  C 170,125 110,135 50,143
  C 75,140 100,132 123,122
`

/* City nodes — coords from lat/lon mapped to viewBox */
const DR_CITIES = [
  { id: 'sd', name: 'Santo Domingo', x: 123, y: 122, delay: '0s',   labelDx: 0,  labelDy: 14, anchor: 'middle' },
  { id: 'st', name: 'Santiago',      x: 92,  y: 73,  delay: '0.5s', labelDx: 0,  labelDy: 13, anchor: 'middle' },
  { id: 'pp', name: 'Puerto Plata',  x: 86,  y: 56,  delay: '1.0s', labelDx: -2, labelDy: -9, anchor: 'end'    },
  { id: 'pc', name: 'Punta Cana',    x: 185, y: 117, delay: '1.5s', labelDx: 0,  labelDy: -10, anchor: 'middle' },
  { id: 'pd', name: 'Pedernales',    x: 50,  y: 143, delay: '2.0s', labelDx: 0,  labelDy: 13, anchor: 'middle' },
]

/* ─────────────────────────────────────────────────────────────────────────
   INJECTED STYLES
───────────────────────────────────────────────────────────────────────── */
const STYLES = `
  /* ── Logo flip ── */
  @keyframes logo-flip-anim {
    0%   { transform: perspective(400px) rotateY(0deg); }
    100% { transform: perspective(400px) rotateY(360deg); }
  }
  .logo-flipping { animation: logo-flip-anim 650ms cubic-bezier(0.34,1.56,0.64,1) forwards; }

  /* ── Serpent travel ── */
  @keyframes snake-travel {
    from { stroke-dashoffset: 0; }
    to   { stroke-dashoffset: -1; }
  }

  /* ── Serpent color cycle ── */
  @keyframes snake-color {
    0%   { stroke: #1a6ff0; }
    33%  { stroke: #00C896; }
    66%  { stroke: #3b82f6; }
    100% { stroke: #1a6ff0; }
  }

  /* ── City node pulse ── */
  @keyframes node-pulse {
    0%, 100% { transform: scale(1);   opacity: 0.45; }
    50%       { transform: scale(2.6); opacity: 0;    }
  }
  .pulse-ring { transform-box: fill-box; transform-origin: center; }

  /* ── Globe slow rotate hint ── */
  @keyframes globe-float {
    0%, 100% { transform: translateY(0px) scale(1); }
    50%       { transform: translateY(-6px) scale(1.02); }
  }

  /* ── Typewriter cursor ── */
  @keyframes cursor-blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0; }
  }
  .tw-cursor {
    display: inline-block; width: 1.5px; height: 0.8em;
    background: rgba(34,197,94,0.85); margin-left: 2px;
    vertical-align: middle; animation: cursor-blink 0.75s step-end infinite;
  }

  /* ── Meteor Shower ── */
  @keyframes meteorFall {
    0% { transform: rotate(-45deg) translate(0, 0); opacity: 1; }
    100% { transform: rotate(-45deg) translate(-1500px, 1500px); opacity: 0; }
  }

  /* ── 3D Globe wrapper ── */
  .globe-3d-wrapper {
    margin-top: 8px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .globe-svg {
    width: 100%;
    max-width: 240px;
    display: block;
    animation: globe-float 5s ease-in-out infinite;
    filter: drop-shadow(0 15px 25px rgba(0,0,0,0.5))
            drop-shadow(0 0 40px rgba(0, 200, 150, 0.2));
    transition: filter 0.4s ease;
    overflow: visible;
  }
  .globe-3d-wrapper:hover .globe-svg {
    animation-play-state: paused;
    filter: drop-shadow(0 20px 30px rgba(0,0,0,0.6))
            drop-shadow(0 0 50px rgba(26, 111, 240, 0.4));
  }
  .globe-floor-glow {
    width: 48%; height: 10px; margin-top: -4px;
    background: radial-gradient(ellipse, rgba(0, 200, 150, 0.3), transparent 72%);
    filter: blur(7px); pointer-events: none;
  }

  /* ── Footer gap override ── */
  .footer-grid { gap: clamp(1.5rem, 3vw, 2.5rem) !important; }

  .footer-brand-tagline {
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgba(34, 211, 238, 0.85);
    margin-top: 2px;
  }
  .footer-svc a {
    color: #22d3ee !important;
  }
  .footer-svc a:hover {
    color: #67e8f9 !important;
  }
  .socials button.social-disabled {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    color: rgba(255, 255, 255, 0.35);
    cursor: not-allowed;
    padding: 0;
  }
  .footer-cta-demo {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    margin-bottom: 1rem;
    padding: 0.65rem 1.15rem;
    border-radius: 9999px;
    font-size: 0.8125rem;
    font-weight: 600;
    font-family: var(--font-heading);
    color: #fff;
    text-decoration: none;
    background: linear-gradient(135deg, #25D366, #128C7E);
    box-shadow: 0 8px 24px rgba(37, 211, 102, 0.28);
    transition: filter 0.25s, transform 0.25s;
  }
  .footer-cta-demo:hover { filter: brightness(1.06); transform: translateY(-1px); }
  .footer-bottom-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.5rem 1.25rem;
    width: 100%;
  }
  .footer-bottom-split { opacity: 0.35; user-select: none; }

  /* ── City labels — responsive, no overlap ── */
  .globe-city-label {
    font-size: clamp(5.5px, 2.1vw, 8px);
    paint-order: stroke fill;
    stroke: rgba(6, 14, 30, 0.85);
    stroke-width: 2.5px;
    stroke-linejoin: round;
  }

  /* ── Mobile: globe first ── */
  @media (max-width: 639px) {
    .globe-cta-cell { order: -1; }
    .globe-svg      { max-width: 200px !important; }
    .globe-city-label { font-size: 5px; letter-spacing: 0.01em; }
  }
  @media (min-width: 1024px) {
    .globe-city-label { font-size: 7.5px; }
  }
`

/* ─────────────────────────────────────────────────────────────────────────
   METEOR SHOWER (Footer)
───────────────────────────────────────────────────────────────────────── */
function FooterMeteorShower({ trigger }) {
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    if (trigger > 0) {
      const count = 15 + Math.floor(Math.random() * 10);
      const newMeteors = Array.from({ length: count }).map((_, i) => ({
        id: `ft-meteor-${trigger}-${i}`,
        left: Math.random() * 120 - 10,
        top: Math.random() * -100,
        delay: Math.random() * 0.4,
        duration: 0.5 + Math.random() * 0.7,
        size: 0.5 + Math.random() * 2,
      }));
      setMeteors(newMeteors);
      const timer = setTimeout(() => setMeteors([]), 1500);
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  if (meteors.length === 0) return null;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {meteors.map(m => (
        <div key={m.id} style={{
          position: 'absolute', left: `${m.left}%`, top: `${m.top}px`,
          width: `${m.size}px`, height: `${m.size * 40}px`,
          background: 'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(0,200,150,0) 100%)',
          borderRadius: '99px', boxShadow: '0 0 12px 2px rgba(0,200,150,0.5)',
          transform: 'rotate(-45deg)',
          animation: `meteorFall ${m.duration}s ease-in ${m.delay}s forwards`,
          opacity: 0,
        }} />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   GLOBO MUNDIAL  —  pure SVG + CSS, no external library
/* ─────────────────────────────────────────────────────────────────────────
   MAPA REPÚBLICA DOMINICANA
───────────────────────────────────────────────────────────────────────── */
function MapDR() {
  return (
    <div className="globe-3d-wrapper">
      <svg
        viewBox="0 0 240 240"
        preserveAspectRatio="xMidYMid meet"
        className="globe-svg"
        aria-label="Mapa de República Dominicana — ruta de conexiones"
      >
        <defs>
          <radialGradient id="sphere-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="rgba(26,111,240,0.1)" />
            <stop offset="80%"  stopColor="rgba(0,200,150,0.02)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          <linearGradient id="land-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="rgba(0,200,150,0.85)" />
            <stop offset="100%" stopColor="rgba(26,111,240,0.85)" />
          </linearGradient>

          <filter id="snake-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <filter id="node-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.8" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="rgba(0,200,150,0.8)" />
            <stop offset="50%"  stopColor="rgba(26,111,240,0.6)" />
            <stop offset="100%" stopColor="rgba(0,200,150,0.8)" />
          </linearGradient>
        </defs>

        {/* ════ BACKGROUND GLOW ════ */}
        <circle cx="120" cy="120" r="110" fill="url(#sphere-bg)" />

        {/* ════ GRID LINES ════ */}
        <g stroke="rgba(0,200,150,0.15)" strokeWidth="0.8" fill="none">
          {[40, 80, 120, 160, 200].map(y => <line key={`lat-${y}`} x1="10" y1={y} x2="230" y2={y} />)}
          {[40, 80, 120, 160, 200].map(x => <line key={`lon-${x}`} x1={x} y1="10" x2={x} y2="230" />)}
        </g>

        {/* ════ DOMINICAN REPUBLIC SILHOUETTE ════ */}
        <g fill="url(#land-fill)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" style={{ shapeRendering: 'geometricPrecision' }}>
          <path d={DR_LAND_PATH} />
        </g>

        {/* ════ STATIC FAINT TRAIL ════ */}
        <path
          d={DR_ROUTE}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* ════ SERPENT — OUTER GLOW ════ */}
        <path
          d={DR_ROUTE}
          fill="none"
          strokeWidth="11"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="0.36 0.64"
          filter="url(#snake-glow)"
          style={{ animation: 'snake-travel 6s linear infinite, snake-color 3s linear infinite', opacity: 0.42 }}
        />

        {/* ════ SERPENT — MID BODY ════ */}
        <path
          d={DR_ROUTE}
          fill="none"
          strokeWidth="3.5"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="0.36 0.64"
          style={{ animation: 'snake-travel 6s linear infinite, snake-color 3s linear infinite', opacity: 0.78 }}
        />

        {/* ════ SERPENT — SHARP CORE ════ */}
        <path
          d={DR_ROUTE}
          fill="none"
          strokeWidth="1.6"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="0.36 0.64"
          style={{ animation: 'snake-travel 6s linear infinite, snake-color 3s linear infinite' }}
        />

        {/* ════ CITY NODES ════ */}
        {DR_CITIES.map((c) => (
          <g key={c.id}>
            <circle
              className="pulse-ring"
              cx={c.x} cy={c.y} r="6"
              fill="none"
              stroke="rgba(0,200,150,0.6)"
              strokeWidth="1.5"
              style={{ animation: `node-pulse 3.2s ease-in-out ${c.delay} infinite` }}
            />
            <circle cx={c.x} cy={c.y} r="2.5" fill="white" filter="url(#node-glow)" />
            <text
              x={c.x + (c.labelDx ?? 0)}
              y={c.y + (c.labelDy ?? -10)}
              textAnchor={c.anchor ?? 'middle'}
              fill="rgba(255,255,255,0.95)"
              fontWeight="600"
              fontFamily="system-ui, -apple-system, sans-serif"
              letterSpacing="0.03em"
              className="globe-city-label"
            >{c.name}</text>
          </g>
        ))}

        {/* ════ OUTER RADAR RING ════ */}
        <circle cx="120" cy="120" r="115" fill="none" stroke="url(#ring-grad)" strokeWidth="3" />
        <circle cx="120" cy="120" r="115" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      </svg>

      {/* Floor glow — sells the 3D lift */}
      <div className="globe-floor-glow" aria-hidden="true" />
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
   RD BADGE — Flag + DGII artificial logo
───────────────────────────────────────────────────────────────────────── */
function RdBadge() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '14px',
      marginTop: '16px', paddingTop: '14px',
      borderTop: '1px solid rgba(255,255,255,0.07)',
    }}>
      {/* Flag + country name */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
        <svg width="40" height="27" viewBox="0 0 40 27" aria-label="Bandera República Dominicana" style={{ borderRadius: '2px', boxShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
          <rect width="20" height="13.5" fill="#002D62"/>
          <rect x="20" width="20" height="13.5" fill="#CE1126"/>
          <rect y="13.5" width="20" height="13.5" fill="#CE1126"/>
          <rect x="20" y="13.5" width="20" height="13.5" fill="#002D62"/>
          <rect x="0" y="11.5" width="40" height="4" fill="white"/>
          <rect x="18" y="0" width="4" height="27" fill="white"/>
          <circle cx="20" cy="13.5" r="4" fill="white"/>
          <circle cx="20" cy="13.5" r="2.8" fill="#002D62"/>
          <text x="20" y="15.5" textAnchor="middle" fill="white" fontSize="3.2" fontWeight="bold" fontFamily="sans-serif">RD</text>
        </svg>
        <span style={{
          fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.07em',
          background: 'linear-gradient(90deg,#4d8edc 0%,#ffffff 48%,#e84040 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          textTransform: 'uppercase',
        }}>República Dominicana</span>
      </div>

      {/* Divider */}
      <div style={{ width: '1px', height: '44px', background: 'rgba(255,255,255,0.1)' }} />

      {/* DGII artificial logo */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
        <svg width="38" height="38" viewBox="0 0 38 38" aria-label="DGII — Dirección General de Impuestos Internos">
          <defs>
            <linearGradient id="dgii-shield" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#002D62"/>
              <stop offset="100%" stopColor="#1a4a8a"/>
            </linearGradient>
          </defs>
          <path d="M19 2 L34 7.5 L34 20 C34 29 27 34 19 36 C11 34 4 29 4 20 L4 7.5 Z"
            fill="url(#dgii-shield)" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8"/>
          <rect x="10" y="14" width="7.5" height="10" rx="0.8"
            fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="0.9"/>
          <rect x="20.5" y="14" width="7.5" height="10" rx="0.8"
            fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="0.9"/>
          <line x1="10" y1="17.5" x2="17.5" y2="17.5" stroke="rgba(255,255,255,0.45)" strokeWidth="0.7"/>
          <line x1="10" y1="20" x2="17.5" y2="20" stroke="rgba(255,255,255,0.45)" strokeWidth="0.7"/>
          <line x1="10" y1="22.5" x2="17.5" y2="22.5" stroke="rgba(255,255,255,0.45)" strokeWidth="0.7"/>
          <line x1="20.5" y1="17.5" x2="28" y2="17.5" stroke="rgba(255,255,255,0.45)" strokeWidth="0.7"/>
          <line x1="20.5" y1="20" x2="28" y2="20" stroke="rgba(255,255,255,0.45)" strokeWidth="0.7"/>
          <line x1="20.5" y1="22.5" x2="28" y2="22.5" stroke="rgba(255,255,255,0.45)" strokeWidth="0.7"/>
          <circle cx="19" cy="9.5" r="2.8" fill="#CE1126"/>
          <path d="M19 7.4 L19.5 8.9 L21.1 8.9 L19.8 9.8 L20.3 11.3 L19 10.4 L17.7 11.3 L18.2 9.8 L16.9 8.9 L18.5 8.9 Z" fill="white"/>
        </svg>
        <span style={{ fontSize: '0.52rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.14em', fontWeight: 700 }}>DGII</span>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────────────────────────────────── */
export default function Footer() {
  const year = typeof SITE.year === 'function' ? SITE.year() : new Date().getFullYear()
  const [logoAnimating, setLogoAnimating] = useState(false)
  const [welcome,  setWelcome]  = useState(false)
  const [wText,    setWText]    = useState('')
  const { displayed, showCursor } = useTypewriter('Hecho por Dostin Santana')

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

  const [meteorTrigger, setMeteorTrigger] = useState(0)

  const handleLogoClick = () => {
    if (!logoAnimating) setLogoAnimating(true)
    setWelcome(false)
    setMeteorTrigger(prev => prev + 1)
    if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('triggerMeteor'))
    setTimeout(() => setWelcome(true), 50)
  }

  return (
    <footer className="footer aurora-bg" style={{ position: 'relative', overflow: 'hidden' }}>
      <BrandGlowBackground variant="footer" intensity={0.42} showRing showFloor />
      <FooterMeteorShower trigger={meteorTrigger} />
      <style>{STYLES}</style>
      <div className="footer-glow" aria-hidden="true" />

      <div className="container-xl" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          className="footer-grid"
          variants={containerV}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {/* ── Brand ──────────────────────────────────────────────── */}
          <motion.div variants={itemV} className="footer-brand">
            <div className="brand-header" style={{ cursor: 'pointer' }} onClick={handleLogoClick}>
              <img
                src="/LCS.png"
                alt="Logic Code Spot logo"
                className={logoAnimating ? 'logo-flipping' : ''}
                onAnimationEnd={() => setLogoAnimating(false)}
                width={164} height={164}
                style={{
                  width: 'clamp(48px, 8vw, 62px)', height: 'clamp(48px, 8vw, 62px)',
                  objectFit: 'contain',
                  imageRendering: '-webkit-optimize-contrast',
                  filter: 'drop-shadow(0 0 16px rgba(34,197,94,0.60)) drop-shadow(0 0 32px rgba(30,64,175,0.50)) contrast(1.08) saturate(1.15) brightness(1.04)',
                }}
              />
              <div style={{ lineHeight: 1.2 }}>
                <h2 style={{ margin: 0 }}>{SITE.name}</h2>
                <p className="footer-brand-tagline">Software Solutions</p>
                {welcome && (
                  <span style={{ fontSize: '0.7rem', letterSpacing: '0.1em', background: 'linear-gradient(90deg,#3b82f6,#22c55e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 600, display: 'block' }}>
                    {wText}<span style={{ opacity: 0.7, WebkitTextFillColor: '#22c55e' }}>▌</span>
                  </span>
                )}
              </div>
            </div>
            <p>{FOOTER_COPY.mission}</p>
            <a href={`mailto:${EMAIL}`} className="email-pill" aria-label={`Enviar email a ${EMAIL}`}>
              <span aria-hidden="true" />{EMAIL}
            </a>
            <nav className="socials" aria-label="Redes sociales">
              {SOCIALS.map(({ id, label, href }) =>
                href ? (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                  >
                    <SocialIcon id={id} />
                  </a>
                ) : (
                  <button
                    key={id}
                    type="button"
                    className="social-disabled"
                    disabled
                    aria-disabled="true"
                    title="Por confirmar"
                    aria-label={`${label} — por confirmar`}
                  >
                    <SocialIcon id={id} />
                  </button>
                ),
              )}
            </nav>
          </motion.div>

          {/* ── Servicios ──────────────────────────────────────────── */}
          <motion.div variants={itemV} className="footer-links footer-svc">
            <h4>Servicios</h4>
            {SERVICE_SUBLINKS.map((s) => (
              <a key={s.label} href={s.href}>
                {s.label}
              </a>
            ))}
          </motion.div>

          {/* ── Empresa ────────────────────────────────────────────── */}
          <motion.div variants={itemV} className="footer-links">
            <h4>Empresa</h4>
            {COMPANY_LINKS.map((c) => (
              <a key={c.label} href={c.href}>
                {c.label}
              </a>
            ))}
          </motion.div>

          {/* ── Globe CTA ──────────────────────────────────────────── */}
          <motion.div variants={itemV} className="footer-cta glass-card noise globe-cta-cell">
            <h4>{FOOTER_COPY.ctaTitle}</h4>
            <p>{FOOTER_COPY.ctaBody}</p>
            <a
              href={WA.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-cta-demo"
            >
              {FOOTER_COPY.ctaButton}
            </a>
            <MapDR />
          </motion.div>

        </motion.div>

        {/* ── Bottom ─────────────────────────────────────────────── */}
        <div className="footer-bottom">
          <div className="footer-bottom-meta">
            <span>🇩🇴 REPÚBLICA DOMINICANA</span>
            <span className="footer-bottom-split" aria-hidden="true">|</span>
            <span>Datos Seguros</span>
            <span className="footer-bottom-split" aria-hidden="true">|</span>
            <span>
              © {year} {SITE.name} — Todos los derechos reservados
            </span>
          </div>
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontStyle: 'italic', opacity: 0.72 }}>
            {displayed}
            {showCursor && <span className="tw-cursor" aria-hidden="true" />}
          </span>
        </div>
      </div>
    </footer>
  )
}
