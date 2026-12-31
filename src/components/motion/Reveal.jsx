import { useEffect, useRef, useState } from 'react'
import { MOTION, prefersReducedMotion } from '../../motion/config'

/**
 * Entrance on scroll. The markup stays visible until JS arms the observer,
 * so a failed script never leaves a blank section.
 */
export default function Reveal({ children, className = '', delay = 0, y = 22 }) {
  const ref = useRef(null)
  const [armed, setArmed] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setShown(true)
      return undefined
    }
    setArmed(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const hidden = armed && !shown
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? `translateY(${y}px)` : 'none',
        transition: armed
          ? `opacity ${MOTION.enter}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform ${MOTION.enter}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`
          : 'none',
      }}
    >
      {children}
    </div>
  )
}
