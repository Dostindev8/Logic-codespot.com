import { useCallback, useEffect, useRef, useState } from 'react'

/** Brand showreels — shown one at a time, then the other */
const DEFAULT_SOURCES = [
  { src: '/Videos/OfertaLCS.mp4', poster: '/Logiccoded.webp' },
  { src: '/Videos/FactP.mp4', poster: '/newFactP.webp' },
]

const CROSSFADE_MS = 1600
const HOLD_MS = 14000
const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

/**
 * Dual background videos: only one visible at a time, then crossfade to the next.
 * Pauses off-viewport; respects prefers-reduced-motion; poster/gradient fallback.
 */
export default function HeroBackgroundVideos({
  sources = DEFAULT_SOURCES,
  holdMs = HOLD_MS,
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

  // Only the active clip plays; the other stays paused (saves CPU, clear sequence)
  useEffect(() => {
    const vids = videoRefs.current
    vids.forEach((v, i) => {
      if (!v || failed[i]) return
      if (reducedMotion) {
        v.pause()
        try { v.currentTime = 0 } catch { /* ignore */ }
        return
      }
      if (!inView) {
        v.pause()
        return
      }
      if (i === active) playSafe(v)
      else v.pause()
    })
  }, [active, inView, reducedMotion, failed, playSafe])

  // Hold active video, then swap to the other once
  useEffect(() => {
    if (reducedMotion) return
    if (failed[0] && failed[1]) return
    if (failed[0] || failed[1]) {
      setActive(failed[0] ? 1 : 0)
      return
    }
    const id = setTimeout(() => {
      setActive((a) => (a === 0 ? 1 : 0))
    }, holdMs)
    return () => clearTimeout(id)
  }, [active, reducedMotion, failed, holdMs])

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
          ref={(el) => { videoRefs.current[i] = el }}
          className="hero-bg-videos__clip"
          src={item.src}
          poster={item.poster}
          muted
          playsInline
          loop
          autoPlay={!reducedMotion && i === 0}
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
          style={{ backgroundImage: `url(${sources[0]?.poster || '/Logiccoded.webp'})` }}
        />
      )}

      <div className="hero-bg-videos__overlay" />
    </div>
  )
}
