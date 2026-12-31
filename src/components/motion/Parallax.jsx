import { useEffect, useRef } from 'react'
import { MOTION, prefersReducedMotion } from '../../motion/config'

/** Subtle translate tied to scroll. Disabled for reduced motion. Cleans up on unmount. */
export default function Parallax({ children, className, speed = 0.12 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return undefined

    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const view = window.innerHeight || 1
      const progress = (view - rect.top) / (view + rect.height)
      const clamped = Math.max(0, Math.min(1, progress))
      const shift = (clamped - 0.5) * MOTION.parallax * speed * 8
      el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
      el.style.transform = ''
    }
  }, [speed])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
