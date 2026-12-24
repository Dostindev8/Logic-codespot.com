import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  FiHome,
  FiSettings,
  FiFolder,
  FiUsers,
  FiX,
  FiChevronDown,
  FiChevronRight,
  FiMail,
  FiGithub,
  FiYoutube,
} from 'react-icons/fi'
import { HiOutlineCube, HiOutlineCalculator } from 'react-icons/hi2'
import { FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import {
  NAV_LINKS,
  SERVICE_SUBLINKS,
  SOCIALS,
  WA,
  FACILITO_CTA,
} from '../../config/site'

const NAV_ICONS = {
  home: FiHome,
  gear: FiSettings,
  cube: HiOutlineCube,
  folder: FiFolder,
  calc: HiOutlineCalculator,
  users: FiUsers,
}

const SOCIAL_ICON = {
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  github: FiGithub,
  email: FiMail,
  youtube: FiYoutube,
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

function dispatchSidebarEvent(open) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('lcs:sidebar', { detail: { open } }))
}

function DrFlag({ className }) {
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
      <rect width="30" height="20" fill="#fff" />
      <rect width="13" height="8" fill="#002d62" />
      <rect x="17" width="13" height="8" fill="#ce1126" />
      <rect y="12" width="13" height="8" fill="#ce1126" />
      <rect x="17" y="12" width="13" height="8" fill="#002d62" />
    </svg>
  )
}

function SidebarDecor() {
  return (
    <div className="msb-decor" aria-hidden="true">
      <div className="msb-decor__bg" />
      <svg className="msb-decor__edge" viewBox="0 0 60 800" preserveAspectRatio="none">
        <defs>
          <linearGradient id="msbEdge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="0.55" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="1" stopColor="#22c55e" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path d="M58 0 V120 L40 170 V560 L58 610 V800" fill="none" stroke="url(#msbEdge)" strokeWidth="2" />
        <path d="M58 150 L22 250" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
        <path d="M58 650 L26 760" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      </svg>
      <svg className="msb-decor__circuit" viewBox="0 0 380 120" preserveAspectRatio="xMidYMax slice">
        <g fill="none" stroke="rgba(34,211,238,0.28)" strokeWidth="1.2">
          <path d="M0 70 H80 L100 50 H190 L210 70 H300" />
          <path d="M0 95 H50 L70 80 H150 L170 100 H260" />
          <path d="M30 120 V105 H120 L135 90 H220" />
        </g>
        <g fill="#22d3ee" opacity="0.7">
          <circle cx="300" cy="70" r="3" />
          <circle cx="260" cy="100" r="2.5" />
          <circle cx="220" cy="90" r="2.5" />
          <circle cx="100" cy="50" r="2" />
        </g>
      </svg>
    </div>
  )
}

export default function MobileSidebar({ open, onClose, activeSection, returnFocusRef }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const touchStart = useRef(null)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesId = useId()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    dispatchSidebarEvent(open)
  }, [open])

  useEffect(() => {
    if (!open) return undefined

    const main = document.getElementById('main-content')
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (main) main.inert = true

    const t = requestAnimationFrame(() => closeRef.current?.focus())

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter(
        (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-disabled') !== 'true',
      )
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    const onResize = () => {
      if (window.innerWidth >= 1024) onClose()
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(t)
      document.body.style.overflow = prevOverflow
      if (main) main.inert = false
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      returnFocusRef?.current?.focus({ preventScroll: true })
    }
  }, [open, onClose, returnFocusRef])

  const handleTouchStart = (e) => {
    touchStart.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e) => {
    if (touchStart.current == null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStart.current
    if (touchStart.current - endX > 48) onClose()
    touchStart.current = null
  }

  const handleNavClick = useCallback((event) => {
    const href = event.currentTarget.getAttribute('href') || ''
    document.body.style.overflow = ''
    const main = document.getElementById('main-content')
    if (main) main.inert = false
    onClose()
    if (!href.startsWith('#') || href.length < 2) return

    const target = document.getElementById(href.slice(1))
    if (!target) return

    // Lenis owns in-page scrolling. Unlock first, then let the hash navigation run
    // after the drawer releases the page; a manual scrollTo gets overwritten.
    event.preventDefault()
    window.setTimeout(() => {
      if (window.location.hash === href) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
      }
      const link = document.createElement('a')
      link.href = href
      link.style.display = 'none'
      document.body.appendChild(link)
      link.click()
      link.remove()
    }, 320)
  }, [onClose])

  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.2 } }
    : {
        initial: { x: '-100%' },
        animate: { x: 0 },
        exit: { x: '-100%' },
        transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
      }

  return (
    <AnimatePresence>
      {open && (
        <>
          <style>{`
            .msb-overlay {
              position: fixed; inset: 0; z-index: var(--z-sidebar, 60);
              background: rgba(2, 6, 18, 0.72);
              backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
            }
            .msb-panel {
              position: fixed; top: 0; bottom: 0; left: 0; z-index: calc(var(--z-sidebar, 60) + 10);
              height: auto; max-height: 100dvh; width: min(88vw, 380px);
              display: flex; flex-direction: column; overflow: hidden;
              border-radius: 0 1.5rem 1.5rem 0;
              border: 1px solid rgba(34, 211, 238, 0.32); border-left: none;
              box-shadow: 0 0 0 1px rgba(59,130,246,0.12), 8px 0 60px rgba(0,0,0,0.55), 0 0 40px rgba(34,211,238,0.14);
            }
            @media (min-width: 1024px) { .msb-overlay, .msb-panel { display: none; } }
            .msb-decor { position: absolute; inset: 0; pointer-events: none; }
            .msb-decor__bg {
              position: absolute; inset: 0;
              background:
                radial-gradient(120% 50% at 30% 0%, rgba(30, 64, 175, 0.28), transparent 60%),
                radial-gradient(80% 40% at 100% 100%, rgba(34, 197, 94, 0.12), transparent 60%),
                linear-gradient(170deg, rgba(6, 14, 34, 0.98) 0%, rgba(8, 20, 46, 0.97) 55%, rgba(5, 12, 28, 0.99) 100%);
              backdrop-filter: blur(24px) saturate(1.3); -webkit-backdrop-filter: blur(24px) saturate(1.3);
            }
            .msb-decor__edge {
              position: absolute; top: 0; right: 0; height: 100%; width: 60px;
              filter: drop-shadow(0 0 6px rgba(34, 211, 238, 0.65));
            }
            .msb-decor__circuit { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 120px; }
            .msb-body {
              position: relative; z-index: 1; flex: 1; min-height: 0;
              display: flex; flex-direction: column;
              padding: max(0.9rem, env(safe-area-inset-top)) clamp(1.9rem, 9vw, 2.6rem) max(1rem, env(safe-area-inset-bottom)) 1rem;
              overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain;
            }
            .msb-close {
              align-self: flex-start; width: 44px; height: 44px; flex-shrink: 0;
              display: flex; align-items: center; justify-content: center;
              border-radius: 12px; color: #fff; cursor: pointer;
              background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12);
            }
            .msb-close:hover, .msb-close:focus-visible { border-color: rgba(34,211,238,0.6); box-shadow: 0 0 14px rgba(34,211,238,0.3); }
            .msb-brand { display: flex; flex-direction: column; align-items: center; text-align: center; text-decoration: none; margin-top: -0.5rem; }
            .msb-brand img {
              width: clamp(108px, 36vw, 140px); height: auto; aspect-ratio: 1; object-fit: contain;
              filter: drop-shadow(0 0 14px rgba(34,197,94,0.45)) drop-shadow(0 0 26px rgba(30,64,175,0.4));
            }
            .msb-brand__name {
              margin-top: .55rem; font-family: var(--font-heading); font-weight: 800;
              font-size: clamp(1.25rem, 5.6vw, 1.5rem); letter-spacing: -0.02em; color: #fff;
            }
            .msb-brand__tag {
              margin-top: .15rem; font-family: var(--font-heading); font-weight: 700;
              font-size: clamp(.62rem, 2.6vw, .72rem); letter-spacing: .28em; text-transform: uppercase;
              color: #3b82f6; text-shadow: 0 0 10px rgba(59,130,246,0.45);
            }
            .msb-divider { height: 1px; margin: 1.1rem 0 1rem; background: linear-gradient(90deg, transparent, rgba(59,130,246,0.45), transparent); }
            .msb-label {
              display: flex; align-items: center; gap: .6rem; margin: 0 0 .75rem .35rem;
              font-family: var(--font-heading); font-size: .68rem; font-weight: 700;
              letter-spacing: .2em; text-transform: uppercase; color: rgba(255,255,255,0.5);
            }
            .msb-dots { display: grid; grid-template-columns: repeat(2, 5px); gap: 3px; }
            .msb-dots i { width: 5px; height: 5px; border-radius: 50%; background: rgba(255,255,255,0.5); }
            .msb-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .3rem; }
            .msb-item {
              position: relative; display: flex; align-items: center; min-height: 54px;
              border-radius: 16px; border: 1px solid transparent;
              color: rgba(255,255,255,0.82); text-decoration: none;
              transition: background .2s, border-color .2s, color .2s;
            }
            .msb-item:hover { background: rgba(59,130,246,0.08); color: #fff; }
            .msb-item:focus-visible { outline: 2px solid #22d3ee; outline-offset: 2px; }
            .msb-item[aria-current="page"] {
              color: #fff;
              background: linear-gradient(180deg, rgba(37, 99, 235, 0.32), rgba(30, 58, 138, 0.22));
              border-color: rgba(96, 165, 250, 0.6);
              box-shadow: 0 0 18px rgba(59,130,246,0.35), inset 0 1px 0 rgba(255,255,255,0.12);
              backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
            }
            .msb-item__link { flex: 1; display: flex; align-items: center; min-height: 54px; color: inherit; text-decoration: none; border-radius: 16px; }
            .msb-item__link:focus-visible { outline: 2px solid #22d3ee; outline-offset: 2px; }
            .msb-item__icon { width: 3.1rem; display: flex; justify-content: center; flex-shrink: 0; }
            .msb-item__sep { width: 1px; height: 22px; background: rgba(255,255,255,0.16); flex-shrink: 0; }
            .msb-item__text { padding-left: .95rem; font-family: var(--font-heading); font-weight: 500; font-size: 1.02rem; }
            .msb-item__bar {
              position: absolute; right: .9rem; top: 50%; transform: translateY(-50%);
              width: 4px; height: 22px; border-radius: 4px; background: #22c55e;
              box-shadow: 0 0 10px rgba(34,197,94,0.9);
            }
            .msb-chevron {
              width: 44px; height: 44px; margin-right: .3rem; flex-shrink: 0;
              display: flex; align-items: center; justify-content: center;
              border-radius: 12px; border: none; background: transparent; color: rgba(255,255,255,0.7); cursor: pointer;
            }
            .msb-chevron:focus-visible { outline: 2px solid #22d3ee; }
            .msb-chevron svg { transition: transform .2s; }
            .msb-chevron[aria-expanded="true"] svg { transform: rotate(180deg); }
            .msb-sub { display: flex; flex-direction: column; margin: .15rem 0 .35rem 3.6rem; border-left: 1px solid rgba(59,130,246,0.3); }
            .msb-sub a {
              display: flex; align-items: center; gap: .4rem; min-height: 40px; padding-left: .8rem;
              font-size: .9rem; color: rgba(255,255,255,0.7); text-decoration: none;
            }
            .msb-sub a:hover, .msb-sub a:focus-visible { color: #22d3ee; }
            .msb-foot { margin-top: auto; padding-top: 1.1rem; display: flex; flex-direction: column; gap: .7rem; }
            .msb-ctas { display: grid; grid-template-columns: 1fr 1fr; gap: .55rem; }
            .msb-btn {
              display: flex; align-items: center; justify-content: center; gap: .45rem;
              min-height: 46px; padding: 0 .6rem; border-radius: 14px;
              font-family: var(--font-heading); font-weight: 700; font-size: .88rem; text-decoration: none; text-align: center;
            }
            .msb-btn--wa { color: #fff; background: linear-gradient(135deg, #25D366, #128C7E); box-shadow: 0 4px 18px rgba(37,211,102,0.35); }
            .msb-btn--fac { color: #6ee7b7; border: 1.5px solid rgba(16,185,129,0.55); background: rgba(16,185,129,0.06); }
            .msb-socials { display: flex; justify-content: center; gap: .4rem; flex-wrap: wrap; }
            .msb-social {
              width: 38px; height: 38px; display: flex; align-items: center; justify-content: center;
              border-radius: 11px; color: #fff; text-decoration: none;
              background: rgba(255,255,255,0.06); border: 1px solid rgba(96,165,250,0.25);
            }
            .msb-social:hover, .msb-social:focus-visible { border-color: #22d3ee; box-shadow: 0 0 12px rgba(34,211,238,0.35); }
            .msb-social[aria-disabled="true"] { opacity: .38; cursor: not-allowed; }
            .msb-country {
              display: flex; align-items: center; justify-content: center; gap: .5rem;
              font-family: var(--font-heading); font-size: .68rem; font-weight: 700; letter-spacing: .14em;
              color: rgba(255,255,255,0.6);
            }
            .msb-country svg { width: 22px; height: auto; border-radius: 2px; }
            @media (max-height: 820px) {
              .msb-body { padding-top: max(.55rem, env(safe-area-inset-top)); padding-bottom: max(.55rem, env(safe-area-inset-bottom)); }
              .msb-brand { margin-top: 0; }
              .msb-brand img { width: clamp(76px, 24vw, 96px); }
              .msb-brand__name { margin-top: .28rem; font-size: 1.12rem; }
              .msb-divider { margin: .55rem 0 .5rem; }
              .msb-label { margin-bottom: .4rem; }
              .msb-item, .msb-item__link { min-height: 44px; }
              .msb-foot { padding-top: .55rem; gap: .45rem; }
            }
            @media (max-height: 640px) {
              .msb-close { width: 40px; height: 40px; }
              .msb-brand img { width: 68px; }
              .msb-item, .msb-item__link { min-height: 42px; }
              .msb-btn { min-height: 42px; }
              .msb-social { width: 34px; height: 34px; }
            }
          `}</style>

          <motion.div
            className="msb-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.2 }}
            onClick={onClose}
            role="presentation"
          />
          <motion.aside
            id="mobile-sidebar"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className="msb-panel"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            {...panelMotion}
          >
            <SidebarDecor />

            <div className="msb-body">
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Cerrar menú" className="msb-close">
                <FiX size={20} aria-hidden="true" />
              </button>

              <a href="#inicio" onClick={handleNavClick} className="msb-brand">
                <img src="/LCS.png" alt="" aria-hidden="true" width={112} height={112} />
                <span className="msb-brand__name">Logic Code Spot</span>
                <span className="msb-brand__tag">Software Solutions</span>
              </a>

              <div className="msb-divider" aria-hidden="true" />

              <div className="msb-label">
                <span className="msb-dots" aria-hidden="true"><i /><i /><i /><i /></span>
                Navegación
              </div>

              <nav aria-label="Enlaces del sitio">
                <ul className="msb-list">
                  {NAV_LINKS.map((link) => {
                    const Icon = NAV_ICONS[link.icon] ?? FiHome
                    const isActive = activeSection === link.href
                    const content = (
                      <>
                        <span className="msb-item__icon"><Icon size={22} aria-hidden="true" /></span>
                        <span className="msb-item__sep" aria-hidden="true" />
                        <span className="msb-item__text">{link.label}</span>
                      </>
                    )

                    if (link.icon === 'gear') {
                      return (
                        <li key={link.href}>
                          <div className="msb-item" aria-current={isActive ? 'page' : undefined}>
                            <a href={link.href} onClick={handleNavClick} className="msb-item__link">
                              {content}
                            </a>
                            <button
                              type="button"
                              className="msb-chevron"
                              id={`${servicesId}-trigger`}
                              aria-expanded={servicesOpen}
                              aria-controls={`${servicesId}-panel`}
                              aria-label={servicesOpen ? 'Ocultar servicios' : 'Mostrar servicios'}
                              onClick={() => setServicesOpen((v) => !v)}
                            >
                              <FiChevronDown size={18} aria-hidden="true" />
                            </button>
                          </div>
                          <div
                            id={`${servicesId}-panel`}
                            role="region"
                            aria-labelledby={`${servicesId}-trigger`}
                            hidden={!servicesOpen}
                            className="msb-sub"
                          >
                            {SERVICE_SUBLINKS.map((sub) => (
                              <a key={sub.label} href={sub.href} onClick={handleNavClick}>
                                <FiChevronRight size={14} aria-hidden="true" />
                                {sub.label}
                              </a>
                            ))}
                          </div>
                        </li>
                      )
                    }

                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={handleNavClick}
                          aria-current={isActive ? 'page' : undefined}
                          className="msb-item"
                        >
                          {content}
                          {isActive && <span className="msb-item__bar" aria-hidden="true" />}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>

              <div className="msb-foot">
                <div className="msb-ctas">
                  <a
                    href={WA.hello}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                    className="msb-btn msb-btn--wa"
                    aria-label="Escribir a Logic Code Spot por WhatsApp"
                    data-analytics="click_whatsapp"
                  >
                    <FaWhatsapp size={18} aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a href={FACILITO_CTA.href} target="_blank" rel="noopener noreferrer" onClick={handleNavClick} className="msb-btn msb-btn--fac">
                    Facilito →
                  </a>
                </div>

                <div className="msb-socials">
                  {SOCIALS.map((s) => {
                    const SocialIcon = SOCIAL_ICON[s.id]
                    if (!s.href) {
                      return (
                        <span key={s.id} role="link" aria-disabled="true" aria-label={`${s.label} — por confirmar`} className="msb-social">
                          {SocialIcon ? <SocialIcon size={17} aria-hidden="true" /> : null}
                        </span>
                      )
                    }
                    const isMail = s.href.startsWith('mailto:')
                    const isIg = s.id === 'instagram'
                    return (
                      <a
                        key={s.id}
                        href={s.href}
                        target={isMail ? undefined : '_blank'}
                        rel={isMail ? undefined : 'noopener noreferrer'}
                        onClick={handleNavClick}
                        aria-label={s.ariaLabel || s.label}
                        className="msb-social"
                        data-analytics={isIg ? 'click_instagram' : undefined}
                      >
                        {SocialIcon ? <SocialIcon size={17} aria-hidden="true" /> : null}
                      </a>
                    )
                  })}
                </div>

                <p className="msb-country">
                  <DrFlag />
                  REPÚBLICA DOMINICANA
                </p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
