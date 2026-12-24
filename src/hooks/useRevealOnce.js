import { useEffect, useRef, useState } from 'react'

/** Arms entrance motion only after JS runs, so content stays visible if scripts fail. */
export function useRevealOnce({ threshold = 0.18 } = {}) {
  const ref = useRef(null)
  const [armed, setArmed] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setArmed(true)
    if (reduce || !('IntersectionObserver' in window)) {
      setShown(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, armed, shown]
}
