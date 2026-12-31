import { useEffect, useRef, useState } from 'react'

/** Original layered SVG scenes. Labels live in HTML beside these drawings. */
export default function ServiceIllustration({ kind }) {
  const ref = useRef(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setLive(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => setLive(entry.isIntersecting),
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const label = {
    billing: 'Ilustración de facturación: laptop, comprobante y sello de revisión',
    shop: 'Ilustración de tienda en línea: vitrina, carrito y panel de pedidos',
    web: 'Ilustración de página web: ventana de navegador y bloques de contenido',
    custom: 'Ilustración de software a medida: tablero, módulos y conexiones',
  }[kind] || 'Ilustración del servicio'

  return (
    <div ref={ref} className={`svc-illu${live ? ' is-live' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 420 280" role="img" aria-label={label}>
        <defs>
          <linearGradient id={`svcGlow-${kind}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="1" stopColor="#1d4ed8" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <ellipse cx="210" cy="236" rx="132" ry="18" fill="rgba(56,189,248,0.16)" />
        {kind === 'billing' && <BillingArt />}
        {kind === 'shop' && <ShopArt />}
        {kind === 'web' && <WebArt />}
        {kind === 'custom' && <CustomArt />}
      </svg>
    </div>
  )
}

function BillingArt() {
  return (
    <g className="svc-illu-float">
      <rect x="78" y="58" width="196" height="128" rx="12" fill="#123056" stroke="url(#svcGlow-billing)" strokeWidth="2" />
      <rect x="92" y="72" width="168" height="92" rx="6" fill="#1b3f6e" />
      <rect x="104" y="86" width="78" height="8" rx="4" fill="#7dd3fc" />
      <rect x="104" y="104" width="118" height="6" rx="3" fill="rgba(226,232,240,0.35)" />
      <rect x="104" y="118" width="96" height="6" rx="3" fill="rgba(226,232,240,0.22)" />
      <rect x="104" y="132" width="70" height="6" rx="3" fill="rgba(226,232,240,0.22)" />
      <rect x="118" y="186" width="116" height="10" rx="4" fill="#163056" />
      <g transform="translate(248 78) rotate(8)">
        <rect width="92" height="124" rx="8" fill="#f8fafc" />
        <rect x="12" y="16" width="48" height="8" rx="3" fill="#1d4ed8" />
        <rect x="12" y="36" width="68" height="5" rx="2" fill="#94a3b8" />
        <rect x="12" y="48" width="60" height="5" rx="2" fill="#cbd5e1" />
        <rect x="12" y="60" width="64" height="5" rx="2" fill="#cbd5e1" />
        <circle cx="64" cy="96" r="14" fill="#166534" />
        <path d="M58 96 l4 4 8-9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g transform="translate(54 150)">
        <rect width="58" height="72" rx="8" fill="#0f2744" stroke="#38bdf8" />
        <rect x="10" y="12" width="38" height="6" rx="2" fill="#7dd3fc" />
        <rect x="10" y="26" width="28" height="5" rx="2" fill="#94a3b8" />
        <rect x="10" y="38" width="34" height="5" rx="2" fill="#64748b" />
        <rect x="10" y="52" width="22" height="8" rx="2" fill="#22c55e" />
      </g>
    </g>
  )
}

function ShopArt() {
  return (
    <g className="svc-illu-float">
      <rect x="70" y="70" width="200" height="130" rx="14" fill="#123056" stroke="#7dd3fc" strokeWidth="2" />
      <rect x="86" y="86" width="78" height="58" rx="8" fill="#1d4f86" />
      <rect x="176" y="86" width="78" height="58" rx="8" fill="#1d4f86" />
      <rect x="86" y="154" width="168" height="28" rx="8" fill="#1b3f6e" />
      <circle cx="118" cy="112" r="12" fill="#38bdf8" />
      <circle cx="208" cy="112" r="12" fill="#22d3ee" />
      <g transform="translate(268 118)">
        <path d="M8 18 h54 l-6 34 H16 z" fill="#1b4d78" stroke="#e0f2fe" />
        <path d="M4 18 h62" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
        <circle cx="24" cy="60" r="5" fill="#f8fafc" />
        <circle cx="50" cy="60" r="5" fill="#f8fafc" />
      </g>
    </g>
  )
}

function WebArt() {
  return (
    <g className="svc-illu-float">
      <rect x="64" y="52" width="292" height="176" rx="16" fill="#123056" stroke="#6ee7b7" strokeWidth="2" />
      <rect x="64" y="52" width="292" height="28" rx="16" fill="#1b3f6e" />
      <circle cx="84" cy="66" r="4" fill="#f87171" />
      <circle cx="98" cy="66" r="4" fill="#fbbf24" />
      <circle cx="112" cy="66" r="4" fill="#34d399" />
      <rect x="84" y="98" width="120" height="14" rx="4" fill="#7dd3fc" />
      <rect x="84" y="122" width="168" height="8" rx="3" fill="rgba(226,232,240,0.28)" />
      <rect x="84" y="138" width="148" height="8" rx="3" fill="rgba(226,232,240,0.18)" />
      <rect x="84" y="164" width="72" height="36" rx="8" fill="#123056" />
      <rect x="168" y="164" width="72" height="36" rx="8" fill="#123056" />
      <rect x="252" y="164" width="72" height="36" rx="8" fill="#123056" />
    </g>
  )
}

function CustomArt() {
  return (
    <g className="svc-illu-float">
      <rect x="86" y="64" width="150" height="150" rx="16" fill="#123056" stroke="#fdba74" strokeWidth="2" />
      <rect x="104" y="84" width="48" height="48" rx="10" fill="#1d4f86" />
      <rect x="164" y="84" width="52" height="20" rx="6" fill="#1e3a5f" />
      <rect x="164" y="112" width="52" height="20" rx="6" fill="#1e3a5f" />
      <rect x="104" y="148" width="112" height="14" rx="4" fill="#7dd3fc" />
      <rect x="104" y="172" width="84" height="14" rx="4" fill="#334155" />
      <g stroke="#38bdf8" strokeWidth="2" fill="none">
        <path d="M236 110 H286" />
        <path d="M236 150 H286" />
        <path d="M286 110 V150" />
      </g>
      <rect x="286" y="88" width="64" height="44" rx="10" fill="#1b3f6e" stroke="#7dd3fc" />
      <rect x="286" y="146" width="64" height="44" rx="10" fill="#1b3f6e" stroke="#67e8f9" />
    </g>
  )
}
