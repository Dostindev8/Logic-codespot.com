import { useCallback, useEffect, useRef, useState } from 'react'

/** Brand showreels — most cinematic pair already in /public/Videos */
const DEFAULT_SOURCES = [
  { src: '/Videos/OfertaLCS.mp4', poster: '/Logiccoded.webp' },
  { src: '/Videos/FactP.mp4', poster: '/newFactP.webp' },
]

const CROSSFADE_MS = 1500
const CYCLE_MS = 15000
const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

/**
 * Dual looping background videos with opacity crossfade.
 * Pauses off-viewport; respects prefers-reduced-motion; falls back to poster/gradient.
 */
export default function HeroBackgroundVideos({
  sources = DEFAULT_SOURCES,
  cycleMs = CYCLE_MS,
  crossfadeMs = CROSSFADE_MS,
}) {
  const rootRef = useRef(null)
  const videoRefs = useRef([null, null])
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState([false, false])
  const [reducedMotion, setReducedMotion] = useState(false)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Pause when hero leaves viewport — saves battery/CPU on long pages
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 },
    )
    obs.observe(root)
    return () => obs.disconnect()
  }, [])

  const playSafe = useCallback((el) => {
    if (!el) return
    const p = el.play()
    if (p && typeof p.catch === 'function') p.catch(() => {})
  }, [])

  useEffect(() => {
    const vids = videoRefs.current
    vids.forEach((v, i) => {
      if (!v || failed[i]) return
      if (reducedMotion) {
        v.pause()
        try {
          v.currentTime = 0
        } catch {
          /* ignore seek errors */
        }
        return
      }
      if (inView) playSafe(v)
      else v.pause()
    })
  }, [inView, reducedMotion, failed, playSafe])

  // Crossfade cycle — both videos keep playing; only opacity swaps
  useEffect(() => {
    if (reducedMotion) return
    if (failed[0] && failed[1]) return
    if (failed[0] || failed[1]) {
      setActive(failed[0] ? 1 : 0)
      return
    }
    const id = setInterval(() => {
      setActive((a) => (a === 0 ? 1 : 0))
    }, cycleMs)
    return () => clearInterval(id)
  }, [reducedMotion, failed, cycleMs])

  const onError = (index) => {
    setFailed((prev) => {
      if (prev[index]) return prev
      const next = [...prev]
      next[index] = true
      return next
    })
  }

  const bothFailed = failed[0] && failed[1]
  const opacityFor = (i) => {
    if (failed[i]) return 0
    if (bothFailed) return 0
    if (failed[0] || failed[1]) return failed[i] ? 0 : 1
    if (reducedMotion) return i === 0 ? 1 : 0
    return active === i ? 1 : 0
  }

  return (
    <div ref={rootRef} className="hero-bg-videos" aria-hidden="true">
      {sources.slice(0, 2).map((item, i) => (
        <video
          key={item.src}
          ref={(el) => {
            videoRefs.current[i] = el
          }}
          className="hero-bg-videos__clip"
          src={item.src}
          poster={item.poster}
          muted
          playsInline
          loop
          autoPlay={!reducedMotion}
          preload="metadata"
          disablePictureInPicture
          onError={() => onError(i)}
          style={{
            opacity: opacityFor(i),
            transition: `opacity ${crossfadeMs}ms ${EASE}`,
          }}
        />
      ))}

      {bothFailed && (
        <div
          className="hero-bg-videos__fallback"
          style={{
            backgroundImage: `url(${sources[0]?.poster || '/Logiccoded.webp'})`,
          }}
        />
      )}

      {/* Radial + vignette for WCAG contrast over motion */}
      <div className="hero-bg-videos__overlay" />
    </div>
  )
}
