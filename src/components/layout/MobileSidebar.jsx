import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  FiHome,
  FiSettings,
  FiFolder,
  FiUsers,
  FiX,
  FiGrid,
  FiChevronDown,
  FiMail,
  FiGithub,
  FiYoutube,
} from 'react-icons/fi'
import { HiOutlineCube, HiOutlineCalculator } from 'react-icons/hi2'
import { FaInstagram, FaLinkedin } from 'react-icons/fa'
import {
  NAV_LINKS,
  SERVICE_SUBLINKS,
  SOCIALS,
  SITE,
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
      returnFocusRef?.current?.focus()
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

  const handleNavClick = useCallback(() => onClose(), [onClose])

  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.2 } }
    : {
        initial: { x: '-100%' },
        animate: { x: 0 },
        exit: { x: '-100%' },
        transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
      }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="lg:hidden fixed inset-0 z-[60] cursor-default"
            style={{
              background: 'rgba(2, 6, 18, 0.72)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
            }}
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
            className="lg:hidden fixed top-0 left-0 z-[70] flex flex-col overflow-hidden"
            style={{
              height: '100dvh',
              width: 'min(88vw, 380px)',
              borderTopRightRadius: '1.25rem',
              borderBottomRightRadius: '1.25rem',
              border: '1px solid rgba(34, 211, 238, 0.35)',
              boxShadow:
                'inset -1px 0 0 rgba(34, 211, 238, 0.2), 4px 0 48px rgba(0, 0, 0, 0.45), 0 0 32px rgba(34, 211, 238, 0.12)',
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            {...panelMotion}
          >
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(165deg, rgba(6, 14, 30, 0.97) 0%, rgba(8, 20, 42, 0.96) 50%, rgba(6, 16, 32, 0.98) 100%)',
                  backdropFilter: 'blur(28px) saturate(1.4)',
                  WebkitBackdropFilter: 'blur(28px) saturate(1.4)',
                }}
              />
              <div
                className="absolute inset-0 opacity-90"
                style={{
                  background:
                    'linear-gradient(135deg, transparent 55%, rgba(16, 185, 129, 0.14) 78%, rgba(34, 197, 94, 0.08) 100%)',
                }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 h-32 opacity-40"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(34, 211, 238, 0.07) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(34, 211, 238, 0.07) 1px, transparent 1px)
                  `,
                  backgroundSize: '22px 22px',
                  maskImage: 'linear-gradient(180deg, transparent 0%, black 70%)',
                  WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 70%)',
                }}
              />
            </div>

            <div className="relative z-[1] flex flex-col flex-1 min-h-0 px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar menú"
                className="self-start flex items-center justify-center w-11 h-11 rounded-xl mb-4"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                }}
              >
                <FiX size={20} aria-hidden="true" />
              </button>

              <a href="#inicio" onClick={handleNavClick} className="flex flex-col items-start gap-3 mb-4 no-underline">
                <img
                  src="/LCS.png"
                  alt=""
                  aria-hidden="true"
                  width={96}
                  height={96}
                  className="object-contain"
                  style={{
                    width: 96,
                    height: 96,
                    filter:
                      'drop-shadow(0 0 14px rgba(34,197,94,0.55)) drop-shadow(0 0 28px rgba(30,64,175,0.35))',
                  }}
                />
                <div>
                  <span
                    className="block font-bold text-white"
                    style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}
                  >
                    Logic Code Spot
                  </span>
                  <span
                    className="block text-[0.65rem] font-semibold tracking-[0.14em] uppercase mt-0.5"
                    style={{ color: '#22d3ee' }}
                  >
                    Software Solutions
                  </span>
                </div>
              </a>

              <div className="h-px w-full mb-4" style={{ background: 'rgba(255,255,255,0.1)' }} aria-hidden="true" />

              <div className="flex items-center gap-2 mb-3 px-1">
                <FiGrid size={14} style={{ color: 'rgba(255,255,255,0.45)' }} aria-hidden="true" />
                <span
                  className="text-[0.625rem] font-bold tracking-[0.16em] uppercase"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  Navegación
                </span>
              </div>

              <nav className="flex-1 overflow-y-auto overflow-x-hidden -mx-1 pr-1" aria-label="Enlaces del sitio">
                <ul className="flex flex-col gap-1 list-none p-0 m-0">
                  {NAV_LINKS.map((link) => {
                    const Icon = NAV_ICONS[link.icon] ?? FiHome
                    const isActive = activeSection === link.href
                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={handleNavClick}
                          aria-current={isActive ? 'page' : undefined}
                          className="relative flex items-center gap-3 px-3 rounded-xl no-underline"
                          style={{
                            minHeight: 52,
                            color: isActive ? '#fff' : 'rgba(255,255,255,0.78)',
                            background: isActive
                              ? 'linear-gradient(90deg, rgba(30, 64, 175, 0.22), rgba(34, 197, 94, 0.1))'
                              : 'transparent',
                            border: isActive ? '1px solid rgba(34, 211, 238, 0.35)' : '1px solid transparent',
                            backdropFilter: isActive ? 'blur(8px)' : undefined,
                          }}
                        >
                          <Icon size={18} aria-hidden="true" style={{ flexShrink: 0, opacity: 0.9 }} />
                          <span className="font-medium" style={{ fontFamily: 'var(--font-heading)' }}>
                            {link.label}
                          </span>
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute right-0 top-1/2 -translate-y-1/2 rounded-l-full"
                              style={{
                                width: 4,
                                height: '60%',
                                background: 'linear-gradient(180deg, #22d3ee, #22c55e)',
                                boxShadow: '0 0 12px rgba(34,197,94,0.5)',
                              }}
                            />
                          )}
                        </a>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-3">
                  <button
                    type="button"
                    id={`${servicesId}-trigger`}
                    aria-expanded={servicesOpen}
                    aria-controls={`${servicesId}-panel`}
                    onClick={() => setServicesOpen((v) => !v)}
                    className="w-full flex items-center justify-between gap-2 px-3 rounded-xl min-h-[52px]"
                    style={{
                      color: 'rgba(255,255,255,0.85)',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <span className="flex items-center gap-3 font-medium" style={{ fontFamily: 'var(--font-heading)' }}>
                      <FiSettings size={18} aria-hidden="true" />
                      Servicios
                    </span>
                    <FiChevronDown
                      size={18}
                      aria-hidden="true"
                      style={{
                        transform: servicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                      }}
                    />
                  </button>
                  <div
                    id={`${servicesId}-panel`}
                    role="region"
                    aria-labelledby={`${servicesId}-trigger`}
                    hidden={!servicesOpen}
                    className="mt-1 flex flex-col gap-0.5 pl-2"
                  >
                    {servicesOpen &&
                      SERVICE_SUBLINKS.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          onClick={handleNavClick}
                          className="flex items-center min-h-[44px] px-4 rounded-lg no-underline text-sm"
                          style={{ color: 'rgba(255,255,255,0.7)' }}
                        >
                          {sub.label}
                        </a>
                      ))}
                  </div>
                </div>
              </nav>

              <footer className="flex-shrink-0 pt-4 mt-2 border-t space-y-3" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                <a
                  href={WA.hello}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavClick}
                  className="flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl font-bold text-white no-underline"
                  style={{
                    background: 'linear-gradient(135deg, #25D366, #128C7E)',
                    boxShadow: '0 4px 20px rgba(37,211,102,0.35)',
                  }}
                >
                  WhatsApp
                </a>
                <a
                  href={FACILITO_CTA.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavClick}
                  className="flex items-center justify-center w-full min-h-[48px] rounded-xl font-bold no-underline"
                  style={{
                    color: '#6ee7b7',
                    border: '2px solid rgba(16, 185, 129, 0.45)',
                    background: 'transparent',
                  }}
                >
                  {FACILITO_CTA.label}
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  onClick={handleNavClick}
                  className="flex items-center justify-center gap-2 text-sm no-underline"
                  style={{ color: 'rgba(255,255,255,0.65)' }}
                >
                  <FiMail size={16} aria-hidden="true" />
                  {SITE.email}
                </a>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  {SOCIALS.map((s) => {
                    const SocialIcon = SOCIAL_ICON[s.id]
                    const disabled = !s.href
                    const inner = (
                      <>
                        {SocialIcon ? <SocialIcon size={18} aria-hidden="true" /> : null}
                        <span className="absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0">{s.label}</span>
                      </>
                    )
                    if (disabled) {
                      return (
                        <span
                          key={s.id}
                          role="link"
                          aria-disabled="true"
                          aria-label={s.label}
                          className="flex items-center justify-center w-10 h-10 rounded-full opacity-40"
                          style={{
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            color: '#fff',
                          }}
                        >
                          {inner}
                        </span>
                      )
                    }
                    return (
                      <a
                        key={s.id}
                        href={s.href}
                        target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                        onClick={handleNavClick}
                        aria-label={s.label}
                        className="flex items-center justify-center w-10 h-10 rounded-full no-underline"
                        style={{
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: '#fff',
                        }}
                      >
                        {inner}
                      </a>
                    )
                  })}
                </div>
                <p
                  className="text-center text-xs font-semibold tracking-wide pt-1"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                >
                  REPÚBLICA DOMINICANA 🇩🇴
                </p>
              </footer>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}