import { useEffect } from 'react'
import Lenis from 'lenis'

export default function SmoothScrollProvider({ children }) {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, syncTouch: false })
    let rafId
    const raf = (time) => { 
      lenis.raf(time)
      rafId = requestAnimationFrame(raf) 
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      lenis.destroy()
      cancelAnimationFrame(rafId)
    }
  }, [])

  return children
}
