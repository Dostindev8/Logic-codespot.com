import { useRef, useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/** Static poster only — videos live in the dedicated Videos gallery. */
export default function ProjectMedia({
  poster,
  alt,
  priority = false,
  fallbackSrc,
}) {
  return (
    <div className="pf-media">
      <img
        src={poster}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        width={640}
        height={400}
        onError={(e) => {
          const el = e.currentTarget
          if (fallbackSrc && !el.dataset.fallback) {
            el.dataset.fallback = '1'
            el.src = fallbackSrc
          }
        }}
      />
    </div>
  )
}

/** In-viewport muted loop for the Videos section. Never overlays a project card. */
export function PortfolioVideo({ src, title }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || reduceMotion) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduceMotion])

  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion) return
    if (inView) el.play().catch(() => {})
    else el.pause()
  }, [inView, reduceMotion])

  return (
    <div className="pf-video-frame">
      <video
        ref={ref}
        src={src}
        title={title}
        muted
        loop
        playsInline
        controls
        preload="none"
        controlsList="nodownload"
      />
    </div>
  )
}
