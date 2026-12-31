import { useState, useEffect, useCallback, useRef, memo } from 'react'
import { motion } from 'framer-motion'
import { NAV_LINKS, FACILITO_CTA } from '../../config/site'
import { useScrollAwareNav, HOTSPOT_PX } from '../../hooks/useScrollAwareNav'
import MobileSidebar from './MobileSidebar'
import ScrollProgress from '../motion/ScrollProgress'

export default memo(function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#inicio')
  const [reduceMotion, setReduceMotion] = useState(false)
  const [compact, setCompact] = useState(false)
  const navRootRef = useRef(null)
  const hamburgerRef = useRef(null)
  const pillRef = useRef(null)

  const { visible, reveal, pauseHide, resumeHide } = useScrollAwareNav({ menuOpen })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const sync = () => {
      let current = '#inicio'
      for (const { href } of NAV_LINKS) {
        const el = document.getElementById(href.slice(1))
        if (el && el.getBoundingClientRect().top <= 120) current = href
      }
      setActiveSection(current)
      setCompact(window.scrollY > 24)
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      if (e.clientY <= HOTSPOT_PX) reveal()
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reveal])

  const syncHeaderHeight = useCallback(() => {
    const h = pillRef.current?.offsetHeight ?? navRootRef.current?.offsetHeight ?? 80
    document.documentElement.style.setProperty('--header-h', `${h}px`)
  }, [])

  useEffect(() => {
    syncHeaderHeight()
    const ro = new ResizeObserver(syncHeaderHeight)
    if (pillRef.current) ro.observe(pillRef.current)
    else if (navRootRef.current) ro.observe(navRootRef.current)
    window.addEventListener('resize', syncHeaderHeight)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', syncHeaderHeight)
    }
  }, [syncHeaderHeight])

  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const openMenu = useCallback(() => setMenuOpen(true), [])

  const hidden = !visible
  const navMotionStyle = reduceMotion
    ? {
        opacity: hidden ? 0 : 1,
        visibility: hidden ? 'hidden' : 'visible',
        pointerEvents: hidden ? 'none' : 'auto',
        transition: 'opacity 120ms ease',
      }
    : {
        transform: hidden ? 'translateY(calc(-100% - 24px))' : 'translateY(0)',
        opacity: hidden ? 0 : 1,
        visibility: hidden ? 'hidden' : 'visible',
        pointerEvents: hidden ? 'none' : 'auto',
        transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease, visibility 0.35s',
      }

  const handleFocusIn = () => {
    reveal()
    pauseHide()
  }

  const handleFocusOut = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) resumeHide()
  }

  return (
  <>
    <header
      ref={navRootRef}
      role="navigation"
      aria-label="Navegación principal"
      className="fixed top-0 inset-x-0 z-50 pointer-events-none"
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        paddingLeft: 'env(safe-area-inset-left, 0px)',
        paddingRight: 'env(safe-area-inset-right, 0px)',
        ...navMotionStyle,
      }}
      onMouseEnter={pauseHide}
      onMouseLeave={resumeHide}
      onFocusCapture={handleFocusIn}
      onBlurCapture={handleFocusOut}
    >
      <motion.div
        ref={pillRef}
        className="container-xl pointer-events-auto"
        style={{ paddingTop: '0.75rem', paddingBottom: '0.5rem' }}
      >
        <motion.div
          layout={!reduceMotion}
          className={`relative flex items-center justify-between gap-4 rounded-[1.75rem] ${compact ? 'min-h-[3.35rem]' : 'min-h-[4rem] lg:min-h-[4.25rem]'}`}
          style={{
            paddingInline: 'clamp(0.85rem, 2vw, 1.25rem)',
            background: compact ? 'rgba(6, 14, 30, 0.94)' : 'rgba(6, 14, 30, 0.82)',
            backdropFilter: 'blur(20px) saturate(1.45)',
            WebkitBackdropFilter: 'blur(20px) saturate(1.45)',
            border: '1px solid rgba(59, 130, 246, 0.18)',
            boxShadow: compact
              ? '0 16px 44px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255,255,255,0.06)'
              : '0 12px 40px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255,255,255,0.06)',
            transition: reduceMotion ? 'none' : 'min-height 200ms ease, background 200ms ease, box-shadow 200ms ease',
          }}
        >
          <ScrollProgress />
          <a
            href="#inicio"
            className="flex items-center gap-3 shrink-0 group outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl no-underline"
            aria-label="Logic Code Spot — inicio"
          >
            <img
              src="/LCS.png"
              alt=""
              aria-hidden="true"
              width={164}
              height={164}
              className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              style={{
                width: 'clamp(48px, 7vw, 60px)',
                height: 'clamp(48px, 7vw, 60px)',
                filter:
                  'drop-shadow(0 0 14px rgba(34,197,94,0.55)) drop-shadow(0 0 28px rgba(30,64,175,0.4))',
              }}
            />
            <div className="hidden min-[400px]:block leading-tight">
              <span
                className="block font-bold text-white text-[0.94rem]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Logic Code Spot
              </span>
              <span
                className="block text-[0.65rem] font-semibold tracking-[0.12em] uppercase"
                style={{ color: '#86efac' }}
              >
                Software Solutions
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-6 xl:gap-8" role="list">
            {NAV_LINKS.map((l) => {
              const isActive = activeSection === l.href
              return (
                <a
                  key={l.href}
                  href={l.href}
                  role="listitem"
                  aria-current={isActive ? 'page' : undefined}
                  className="relative py-1 text-sm font-medium no-underline transition-colors duration-200"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
                  }}
                >
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full"
                      style={{
                        background: '#22d3ee',
                        boxShadow: '0 0 10px rgba(34, 211, 238, 0.55)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              )
            })}
          </div>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={FACILITO_CTA.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-bold no-underline transition-shadow hover:shadow-[0_0_18px_rgba(16,185,129,0.45)]"
              style={{
                minHeight: 42,
                padding: '0 1.25rem',
                whiteSpace: 'nowrap',
                fontFamily: 'var(--font-heading)',
                color: '#6ee7b7',
                background: 'linear-gradient(135deg, #071410 0%, #0d1f1a 100%)',
                border: '1px solid rgba(16, 185, 129, 0.55)',
              }}
            >
              {FACILITO_CTA.label}
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
            className="lg:hidden flex flex-col gap-[5px] p-2.5 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors"
            style={{
              background: menuOpen ? 'rgba(59,130,246,0.18)' : 'transparent',
            }}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            aria-controls="mobile-sidebar"
          >
            <span
              className={`block w-5 h-0.5 bg-white rounded-full origin-center transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${
                menuOpen ? 'opacity-0 scale-x-0' : ''
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-white rounded-full origin-center transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </motion.div>
      </motion.div>
    </header>

    <MobileSidebar
      open={menuOpen}
      onClose={closeMenu}
      activeSection={activeSection}
      returnFocusRef={hamburgerRef}
    />
  </>
  )
})