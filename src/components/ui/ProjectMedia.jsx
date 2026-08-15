import { useRef, useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Poster-first project media. Video only plays in-viewport, never autoplays
 * off-screen, and is skipped entirely when the user prefers reduced motion.
 */
export default function ProjectMedia({
  poster,
  videoSrc,
  alt,
  priority = false,
  fallbackSrc,
}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!videoSrc || reduceMotion) return
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35, rootMargin: '0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [videoSrc, reduceMotion])

  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion) return
    if (inView) {
      el.play().catch(() => {})
    } else {
      el.pause()
    }
  }, [inView, reduceMotion])

  const showVideo = Boolean(videoSrc) && !reduceMotion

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
      {showVideo && (
        <video
          ref={ref}
          src={videoSrc}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className={loaded ? 'is-loaded' : ''}
          onLoadedData={() => setLoaded(true)}
        />
      )}
      {showVideo && (
        <span className="pf-preview-badge" aria-hidden="true">▶ Preview</span>
      )}
    </div>
  )
}
