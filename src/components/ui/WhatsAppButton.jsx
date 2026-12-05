import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { WHATSAPP_HELLO } from '../../config/constants'

export default function WhatsAppButton({ hideWhenTargetVisible }) {
  const [tooltip, setTooltip] = useState(false)
  const [targetVisible, setTargetVisible] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    if (!hideWhenTargetVisible || !('IntersectionObserver' in window)) return

    const target = document.getElementById(hideWhenTargetVisible)
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => setTargetVisible(entry.isIntersecting),
      { threshold: 0.05 },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [hideWhenTargetVisible])

  useEffect(() => {
    const onSidebar = (e) => setSidebarOpen(Boolean(e.detail?.open))
    window.addEventListener('lcs:sidebar', onSidebar)
    return () => window.removeEventListener('lcs:sidebar', onSidebar)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  if (targetVisible || sidebarOpen) return null

  return (
    <div
      className="fixed z-50"
      style={{
        isolation: 'isolate',
        bottom: 'max(1.5rem, calc(env(safe-area-inset-bottom, 0px) + 0.75rem))',
        right: 'max(1.5rem, calc(env(safe-area-inset-right, 0px) + 0.75rem))',
      }}
    >
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full right-0 mb-3 rounded-2xl p-4 w-64 glass"
            style={{ boxShadow: '0 16px 40px rgba(0,0,0,0.40)' }}
            role="tooltip"
          >
            <p className="text-sm font-semibold text-white">¿Necesitas ayuda? 👋</p>
            <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Escríbenos y te respondemos al instante.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {!reduceMotion && (
        <>
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: 'rgba(37,211,102,0.35)',
              animation: 'waPulseRing 2.2s ease-out infinite',
              pointerEvents: 'none',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: 'rgba(37,211,102,0.20)',
              animation: 'waPulseRing 2.2s ease-out 0.55s infinite',
              pointerEvents: 'none',
            }}
          />
        </>
      )}

      <motion.a
        href={WHATSAPP_HELLO}
        data-analytics="click_whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setTooltip(true)}
        onMouseLeave={() => setTooltip(false)}
        onFocus={() => setTooltip(true)}
        onBlur={() => setTooltip(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 rounded-full"
        style={{
          background: 'linear-gradient(135deg,#25D366,#128C7E)',
          boxShadow: '0 8px 32px rgba(37,211,102,0.40)',
          position: 'relative', zIndex: 1,
        }}
        aria-label="Escríbenos por WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.61l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.7-6.414-1.9l-.45-.281-3.123 1.047 1.047-3.123-.281-.45A9.965 9.965 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
        </svg>
      </motion.a>
    </div>
  )
}
