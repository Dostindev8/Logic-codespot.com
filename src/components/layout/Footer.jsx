import { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FiChevronRight, FiMail, FiPhone, FiTrendingUp, FiShield } from 'react-icons/fi'
import {
  SITE,
  EMAIL,
  PHONE_TEL,
  TELEFONO_VISIBLE,
  FOOTER_COPY,
  WA,
  SOCIALS,
  SERVICE_SUBLINKS,
  COMPANY_LINKS,
} from '../../config/site'
import BrandGlowBackground from '../ui/BrandGlowBackground'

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

const containerV = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }
const itemV = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } }

/* Simplified RD silhouette in viewBox 0 0 240 200 */
const DR_LAND_PATH = `
  M 51,47 C 55,38 70,34 86,36 C 98,37 108,40 112,42 C 125,46 135,52 140,57
  C 145,60 148,61 150,62 C 158,68 165,72 168,75 C 178,82 185,90 185,97
  C 184,104 182,108 180,109 C 175,107 168,105 162,104 C 148,102 135,102 123,102
  C 110,103 102,105 98,106 C 88,110 80,113 76,114 C 62,118 54,121 50,123
  C 44,118 40,115 42,112 C 44,105 48,95 52,87 C 50,75 48,58 51,47 Z
`

const DR_NODES = [
  { x: 123, y: 102 }, { x: 92, y: 53 }, { x: 86, y: 36 }, { x: 185, y: 97 },
  { x: 50, y: 123 }, { x: 140, y: 60 }, { x: 70, y: 85 }, { x: 160, y: 85 },
]
const DR_LINKS = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 5], [5, 3], [6, 0], [6, 1], [7, 0], [7, 5]]

function DrFlag({ className }) {
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
      <rect width="30" height="20" fill="#fff" />
      <rect width="13" height="8" fill="#002d62" />
      <rect x="17" width="13" height="8" fill="#ce1126" />
      <rect y="12" width="13" height="8" fill="#ce1126" />
      <rect x="17" y="12" width="13" height="8" fill="#002d62" />
      <circle cx="15" cy="10" r="1.6" fill="#1e7a3c" />
    </svg>
  )
}

function MapDR() {
  const ref = useRef(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      setLive(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => setLive(entry.isIntersecting),
      { threshold: 0.28 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <svg ref={ref} viewBox="0 0 240 170" className={`lcs-ft-map${live ? ' is-live' : ''}`} role="img" aria-label="Mapa de República Dominicana con red de conexiones">
      <defs>
        <linearGradient id="ftLand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#1d4ed8" />
        </linearGradient>
        <filter id="ftGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <ellipse cx="120" cy="110" rx="112" ry="40" fill="none" stroke="rgba(56,189,248,0.35)" strokeWidth="1.2" />
      <ellipse cx="120" cy="110" rx="86" ry="28" fill="none" stroke="rgba(56,189,248,0.2)" strokeWidth="1" />
      <path d={DR_LAND_PATH} fill="url(#ftLand)" opacity="0.85" filter="url(#ftGlow)" stroke="rgba(186,230,253,0.85)" strokeWidth="1.2" />
      <g stroke="rgba(224,242,254,0.55)" strokeWidth="0.8">
        {DR_LINKS.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={DR_NODES[a].x} y1={DR_NODES[a].y} x2={DR_NODES[b].x} y2={DR_NODES[b].y} />
        ))}
      </g>
      {DR_NODES.map((n, i) => (
        <g key={`${n.x}-${n.y}`}>
          <circle className="lcs-ft-pulse" cx={n.x} cy={n.y} r="5" fill="none" stroke="rgba(125,211,252,0.7)" style={{ animationDelay: `${i * 0.35}s` }} />
          <circle cx={n.x} cy={n.y} r="2.3" fill="#fff" />
        </g>
      ))}
    </svg>
  )
}

function FooterMeteorShower({ trigger }) {
  const [meteors, setMeteors] = useState([])

  useEffect(() => {
    if (trigger <= 0) return undefined
    const count = 15 + Math.floor(Math.random() * 10)
    setMeteors(Array.from({ length: count }).map((_, i) => ({
      id: `ft-meteor-${trigger}-${i}`,
      left: Math.random() * 120 - 10,
      top: Math.random() * -100,
      delay: Math.random() * 0.4,
      duration: 0.5 + Math.random() * 0.7,
      size: 0.5 + Math.random() * 2,
    })))
    const timer = setTimeout(() => setMeteors([]), 1500)
    return () => clearTimeout(timer)
  }, [trigger])

  if (meteors.length === 0) return null

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {meteors.map((m) => (
        <div key={m.id} style={{
          position: 'absolute', left: `${m.left}%`, top: `${m.top}px`,
          width: `${m.size}px`, height: `${m.size * 40}px`,
          background: 'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(0,200,150,0) 100%)',
          borderRadius: '99px', boxShadow: '0 0 12px 2px rgba(0,200,150,0.5)',
          transform: 'rotate(-45deg)',
          animation: `lcsMeteorFall ${m.duration}s ease-in ${m.delay}s forwards`,
          opacity: 0,
        }} />
      ))}
    </div>
  )
}

const STYLES = `
  @keyframes lcsMeteorFall {
    0% { transform: rotate(-45deg) translate(0, 0); opacity: 1; }
    100% { transform: rotate(-45deg) translate(-1500px, 1500px); opacity: 0; }
  }
  @keyframes lcsLogoFlip {
    0% { transform: perspective(400px) rotateY(0deg); }
    100% { transform: perspective(400px) rotateY(360deg); }
  }
  @keyframes lcsNodePulse {
    0%, 100% { transform: scale(1); opacity: .6; }
    50% { transform: scale(2.4); opacity: 0; }
  }
  .lcs-ft { padding-bottom: calc(clamp(5.5rem, 10vw, 6.5rem) + env(safe-area-inset-bottom, 0px)); }
  .lcs-ft-panel {
    position: relative; z-index: 1;
    border-radius: clamp(20px, 3vw, 28px);
    background: linear-gradient(180deg, rgba(10, 22, 48, 0.78), rgba(6, 14, 32, 0.88));
    border: 1px solid rgba(56, 189, 248, 0.35);
    box-shadow: 0 0 0 1px rgba(59,130,246,0.08), 0 30px 80px rgba(0,0,0,0.45), 0 0 40px rgba(56,189,248,0.12);
    backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
    padding: clamp(1.5rem, 4vw, 2.5rem) clamp(1.15rem, 3.5vw, 2.25rem) 0;
  }
  .lcs-ft-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
  @media (min-width: 640px) {
    .lcs-ft-grid { grid-template-columns: 1fr 1fr; }
    .lcs-ft-brand, .lcs-ft-cta { grid-column: 1 / -1; }
  }
  @media (min-width: 1024px) {
    .lcs-ft-grid { grid-template-columns: 1.15fr 1.05fr 0.75fr 1.2fr; gap: 0; align-items: stretch; }
    .lcs-ft-links a { font-size: .9rem; }
    .lcs-ft-brand, .lcs-ft-cta { grid-column: auto; }
    .lcs-ft-col { padding: 0 clamp(1rem, 2vw, 2rem) 1.25rem; border-left: 1px solid rgba(96, 165, 250, 0.2); display: flex; flex-direction: column; }
    .lcs-ft-brand { padding-right: clamp(1rem, 2vw, 2rem); }
    .lcs-ft-cta { margin-left: clamp(.5rem, 1vw, 1rem); }
  }
  .lcs-ft-brand { display: flex; flex-direction: column; align-items: center; text-align: center; }
  .lcs-ft-logo {
    width: clamp(110px, 14vw, 150px); height: auto; aspect-ratio: 1; object-fit: contain; cursor: pointer;
    background: none; border: 0; padding: 0;
    filter: drop-shadow(0 0 16px rgba(34,197,94,0.45)) drop-shadow(0 0 30px rgba(30,64,175,0.45));
  }
  .lcs-ft-logo img { width: 100%; height: 100%; object-fit: contain; display: block; }
  .lcs-ft-logo.is-flipping img { animation: lcsLogoFlip 650ms cubic-bezier(0.34,1.56,0.64,1); }
  .lcs-ft-name { margin: .6rem 0 0; font-family: var(--font-heading); font-weight: 800; font-size: clamp(1.3rem, 2.4vw, 1.55rem); color: #fff; letter-spacing: -0.02em; }
  .lcs-ft-tag { margin: .15rem 0 0; font-family: var(--font-heading); font-weight: 700; font-size: .7rem; letter-spacing: .26em; text-transform: uppercase; color: #3b82f6; }
  .lcs-ft-welcome { min-height: 1.1em; margin-top: .2rem; font-size: .72rem; letter-spacing: .08em; color: #4ade80; }
  .lcs-ft-mission { margin: .75rem 0 1rem; max-width: 22rem; font-size: .9rem; line-height: 1.6; color: rgba(226,232,240,0.85); }
  .lcs-ft-contacts { display: flex; flex-direction: column; align-items: center; gap: .55rem; width: min(100%, 17.5rem); }
  .lcs-ft-email {
    display: inline-flex; align-items: center; justify-content: center; gap: .55rem; min-height: 44px; padding: 0 1.15rem;
    width: 100%;
    border-radius: 999px; text-decoration: none; color: #e2e8f0; font-size: .88rem; max-width: 100%;
    background: rgba(15, 30, 60, 0.6); border: 1px solid rgba(96,165,250,0.55);
    box-shadow: 0 0 14px rgba(59,130,246,0.25);
    overflow-wrap: anywhere;
  }
  .lcs-ft-email:hover, .lcs-ft-email:focus-visible { border-color: #22d3ee; color: #fff; }
  .lcs-ft-social-label { margin: 1rem 0 0; font-size: .72rem; letter-spacing: .14em; text-transform: uppercase; color: rgba(186,230,253,0.8); }
  .lcs-ft-socials { display: grid; grid-template-columns: repeat(5, 44px); gap: .55rem; margin-top: .55rem; justify-content: center; }
  .lcs-ft-social {
    width: 44px; height: 44px; display: flex; align-items: center; justify-content: center;
    border-radius: 12px; color: #e2e8f0; text-decoration: none;
    background: rgba(15, 30, 60, 0.6); border: 1px solid rgba(96,165,250,0.35);
    transition: border-color .2s, box-shadow .2s, color .2s;
  }
  .lcs-ft-social svg { width: 18px; height: 18px; }
  .lcs-ft-social:hover, .lcs-ft-social:focus-visible { color: #22d3ee; border-color: #22d3ee; box-shadow: 0 0 14px rgba(34,211,238,0.4); }
  .lcs-ft-social[aria-disabled="true"] { opacity: .38; cursor: not-allowed; }
  .lcs-ft-h4 {
    position: relative; display: inline-block; margin: 0 0 1.25rem; padding-bottom: .45rem;
    font-family: var(--font-heading); font-weight: 800; font-size: 1.15rem; letter-spacing: .02em;
    text-transform: uppercase; color: #22d3ee;
  }
  .lcs-ft-h4::after {
    content: ""; position: absolute; left: 0; bottom: 0; width: 42px; height: 2px; border-radius: 2px;
    background: #22d3ee; box-shadow: 0 0 8px rgba(34,211,238,0.8);
  }
  .lcs-ft-links { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .35rem; }
  .lcs-ft-links a {
    display: inline-flex; align-items: center; gap: .45rem; min-height: 40px;
    color: rgba(241,245,249,0.9); text-decoration: none; font-size: .95rem;
    transition: color .2s, transform .2s;
  }
  .lcs-ft-links a svg { color: #22d3ee; flex-shrink: 0; }
  .lcs-ft-links a:hover, .lcs-ft-links a:focus-visible { color: #22d3ee; transform: translateX(2px); }
  .lcs-ft-cta {
    position: relative; overflow: hidden; border-radius: 20px;
    padding: 1.4rem 1.4rem 1rem;
    background: linear-gradient(160deg, rgba(20, 45, 95, 0.75), rgba(8, 20, 46, 0.85));
    border: 1px solid rgba(74, 222, 128, 0.45);
    box-shadow: 0 0 24px rgba(34,197,94,0.15), inset 0 0 30px rgba(56,189,248,0.08);
    display: flex; flex-direction: column;
  }
  .lcs-ft-cta-title { display: flex; align-items: center; gap: .6rem; margin: 0 0 .5rem; font-family: var(--font-heading); font-weight: 800; font-size: 1.2rem; color: #fff; }
  .lcs-ft-cta-title svg { color: #38bdf8; flex-shrink: 0; filter: drop-shadow(0 0 6px rgba(56,189,248,0.7)); }
  .lcs-ft-cta p { margin: 0 0 1rem; font-size: .95rem; line-height: 1.55; color: rgba(226,232,240,0.88); }
  .lcs-ft-demo {
    align-self: flex-start; display: inline-flex; align-items: center; gap: .4rem; min-height: 44px; padding: 0 1.2rem;
    border-radius: 999px; font-family: var(--font-heading); font-weight: 700; font-size: .85rem; color: #fff; text-decoration: none;
    background: var(--grad-green); box-shadow: 0 8px 24px rgba(22,101,52,0.32);
  }
  .lcs-ft-demo:hover, .lcs-ft-demo:focus-visible { filter: brightness(1.07); }
  .lcs-ft-map { width: 100%; max-width: 300px; height: auto; margin: .5rem auto 0; display: block; overflow: visible; }
  .lcs-ft-pulse { transform-box: fill-box; transform-origin: center; animation: lcsNodePulse 3.2s ease-in-out infinite; animation-play-state: paused; }
  .lcs-ft-map.is-live .lcs-ft-pulse { animation-play-state: running; }
  .lcs-ft-map line { stroke-dasharray: 18; stroke-dashoffset: 18; transition: stroke-dashoffset 0.55s ease; }
  .lcs-ft-map.is-live line { stroke-dashoffset: 0; }
  .lcs-ft-bottom {
    margin-top: clamp(1.5rem, 3vw, 2.25rem); padding: 1.1rem 0 1.25rem;
    border-top: 1px solid rgba(96,165,250,0.25);
    display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .85rem 1.5rem;
    font-size: .82rem; color: rgba(226,232,240,0.85); text-align: center;
  }
  @media (min-width: 1024px) { .lcs-ft-bottom { justify-content: space-between; flex-wrap: nowrap; } }
  .lcs-ft-meta { display: inline-flex; align-items: center; gap: .55rem; }
  .lcs-ft-meta--country { font-family: var(--font-heading); font-weight: 800; letter-spacing: .06em; font-size: .78rem; }
  .lcs-ft-meta svg.lcs-ft-flag { width: 34px; height: auto; border-radius: 3px; box-shadow: 0 2px 8px rgba(0,0,0,0.4); }
  .lcs-ft-shield { color: #38bdf8; filter: drop-shadow(0 0 6px rgba(56,189,248,0.6)); }
  .lcs-ft-sep { width: 1px; height: 26px; background: rgba(148,163,184,0.3); display: none; }
  @media (min-width: 1024px) { .lcs-ft-sep { display: block; } }
  .lcs-ft-hl { color: #22d3ee; font-weight: 700; }
  @media (min-width: 1280px) { .lcs-ft-links a { white-space: nowrap; font-size: .95rem; } }
  @media (prefers-reduced-motion: reduce) {
    .lcs-ft-pulse, .lcs-ft-logo.is-flipping img { animation: none; }
    .lcs-ft-map line { stroke-dashoffset: 0; transition: none; }
  }
`

export default function Footer() {
  const reduceMotion = useReducedMotion()
  const year = typeof SITE.year === 'function' ? SITE.year() : new Date().getFullYear()
  const [logoAnimating, setLogoAnimating] = useState(false)
  const [welcome, setWelcome] = useState(false)
  const [wText, setWText] = useState('')
  const [meteorTrigger, setMeteorTrigger] = useState(0)

  useEffect(() => {
    if (!welcome) return undefined
    const msg = 'Bienvenido a Logic Code'
    let i = 0
    setWText('')
    const id = setInterval(() => {
      setWText(msg.slice(0, ++i))
      if (i >= msg.length) { clearInterval(id); setTimeout(() => setWelcome(false), 1800) }
    }, 60)
    return () => clearInterval(id)
  }, [welcome])

  const handleLogoClick = () => {
    setLogoAnimating(true)
    setWelcome(false)
    setMeteorTrigger((prev) => prev + 1)
    if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('triggerMeteor'))
    setTimeout(() => setWelcome(true), 50)
  }

  return (
    <footer className="footer lcs-ft" style={{ position: 'relative', overflow: 'hidden' }}>
      <BrandGlowBackground variant="footer" intensity={0.42} showRing showFloor />
      <FooterMeteorShower trigger={meteorTrigger} />
      <style>{STYLES}</style>
      <div className="footer-glow" aria-hidden="true" />

      <div className="container-xl" style={{ position: 'relative', zIndex: 1 }}>
        <div className="lcs-ft-panel">
          <motion.div
            className="lcs-ft-grid"
            variants={containerV}
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion ? 'visible' : undefined}
            whileInView={reduceMotion ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div variants={itemV} className="lcs-ft-brand">
              <button
                type="button"
                className={`lcs-ft-logo${logoAnimating ? ' is-flipping' : ''}`}
                onClick={handleLogoClick}
                aria-label="Logic Code Spot"
              >
                <img
                  src="/LCS.png"
                  alt=""
                  width={150}
                  height={150}
                  loading="lazy"
                  decoding="async"
                  onAnimationEnd={() => setLogoAnimating(false)}
                />
              </button>
              <h2 className="lcs-ft-name">{SITE.name}</h2>
              <p className="lcs-ft-tag">Software Solutions</p>
              <span className="lcs-ft-welcome" aria-live="polite">{welcome ? wText : ''}</span>
              <p className="lcs-ft-mission">{FOOTER_COPY.mission}</p>
              <div className="lcs-ft-contacts">
              <a href={`mailto:${EMAIL}`} className="lcs-ft-email" aria-label={`Enviar email a ${EMAIL}`}>
                <FiMail size={17} aria-hidden="true" />
                {EMAIL}
              </a>
              <a
                href={PHONE_TEL}
                className="lcs-ft-email"
                aria-label={`Llamar a Logic Code Spot al ${TELEFONO_VISIBLE}`}
                data-analytics="click_telefono"
              >
                <FiPhone size={17} aria-hidden="true" />
                {TELEFONO_VISIBLE}
              </a>
              </div>
              <p className="lcs-ft-social-label">Redes</p>
              <nav className="lcs-ft-socials" aria-label="Redes sociales">
                {SOCIALS.map(({ id, label, href, ariaLabel }) => {
                  if (!href) {
                    return (
                      <span key={id} role="link" aria-disabled="true" title="Por confirmar" aria-label={`${label} — por confirmar`} className="lcs-ft-social">
                        <SocialIcon id={id} />
                      </span>
                    )
                  }
                  const isMail = href.startsWith('mailto:')
                  const isIg = id === 'instagram'
                  return (
                    <a
                      key={id}
                      href={href}
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'me noopener noreferrer'}
                      aria-label={ariaLabel || label}
                      className="lcs-ft-social"
                      data-analytics={isIg ? 'click_instagram' : undefined}
                    >
                      <SocialIcon id={id} />
                    </a>
                  )
                })}
              </nav>
            </motion.div>

            <motion.nav variants={itemV} className="lcs-ft-col" aria-label="Servicios">
              <h4 className="lcs-ft-h4">Servicios</h4>
              <ul className="lcs-ft-links">
                {SERVICE_SUBLINKS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href}><FiChevronRight size={16} aria-hidden="true" />{s.label}</a>
                  </li>
                ))}
              </ul>
            </motion.nav>

            <motion.nav variants={itemV} className="lcs-ft-col" aria-label="Empresa">
              <h4 className="lcs-ft-h4">Empresa</h4>
              <ul className="lcs-ft-links">
                {COMPANY_LINKS.map((c) => (
                  <li key={c.label}>
                    <a href={c.href}><FiChevronRight size={16} aria-hidden="true" />{c.label}</a>
                  </li>
                ))}
              </ul>
            </motion.nav>

            <motion.div variants={itemV} className="lcs-ft-cta">
              <h4 className="lcs-ft-cta-title">
                <FiTrendingUp size={26} aria-hidden="true" />
                {FOOTER_COPY.ctaTitle}
              </h4>
              <p>{FOOTER_COPY.ctaBody}</p>
              <a href={WA.demo} target="_blank" rel="noopener noreferrer" className="lcs-ft-demo">
                {FOOTER_COPY.ctaButton} →
              </a>
              <MapDR />
            </motion.div>
          </motion.div>

          <div className="lcs-ft-bottom">
            <span className="lcs-ft-meta lcs-ft-meta--country">
              <DrFlag className="lcs-ft-flag" />
              REPÚBLICA DOMINICANA
            </span>
            <span className="lcs-ft-sep" aria-hidden="true" />
            <span className="lcs-ft-meta">
              <FiShield size={22} className="lcs-ft-shield" aria-hidden="true" />
              Datos Seguros
            </span>
            <span className="lcs-ft-sep" aria-hidden="true" />
            <span>
              © {year} <span className="lcs-ft-hl">{SITE.name}</span> — Todos los derechos reservados
            </span>
            <span className="lcs-ft-sep" aria-hidden="true" />
            <span>
              Hecho por <span className="lcs-ft-hl">Dostin Santana</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
