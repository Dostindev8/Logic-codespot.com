import { memo, useMemo } from 'react'

const STAR_COUNT = 7
const STAR_COUNT_MOBILE = 4

/**
 * Infinite CSS shooting stars — GPU-friendly, pointer-events none, reduced-motion safe.
 */
export default memo(function ShootingStars() {
  const stars = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }, (_, i) => ({
        id: i,
        top: `${8 + ((i * 17) % 72)}%`,
        left: `${-5 + ((i * 31) % 65)}%`,
        delay: i * 2.6 + (i % 2) * 0.8,
        duration: 2.8 + (i % 4) * 0.55,
        length: 90 + (i % 3) * 35,
      })),
    [],
  )

  return (
    <div className="shooting-stars" aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={s.id}
          className={`shooting-stars__star${i >= STAR_COUNT_MOBILE ? ' shooting-stars__star--desktop' : ''}`}
          style={{
            top: s.top,
            left: s.left,
            width: s.length,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  )
})
