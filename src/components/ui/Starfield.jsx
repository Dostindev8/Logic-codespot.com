import { memo, useMemo, useId } from 'react'

function mulberry32(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildStars(count, seed) {
  const rng = mulberry32(seed)
  return Array.from({ length: count }, (_, i) => {
    const roll = rng()
    return {
      id: i,
      x: rng() * 100,
      y: rng() * 100,
      r: roll < 0.035 ? 2.4 : roll < 0.12 ? 1.6 : roll < 0.38 ? 1.05 : 0.55,
      o: 0.45 + rng() * 0.55,
      bright: roll < 0.055,
      cyan: roll > 0.92,
      twinkle: rng() * 6,
      dur: 2.2 + rng() * 3.8,
    }
  })
}

/**
 * Bright SpaceX-style starfield — pure CSS/SVG, zero layout impact.
 * variant: hero (dense + horizon glow) | section (lighter)
 */
export default memo(function Starfield({ variant = 'hero' }) {
  const isHero = variant === 'hero'
  const glowId = useId().replace(/:/g, '')

  const stars = useMemo(
    () => buildStars(isHero ? 240 : 100, isHero ? 42 : 137),
    [isHero],
  )

  const twinkleStars = useMemo(() => stars.filter((s) => s.bright), [stars])

  return (
    <div className={`starfield starfield--${variant}`} aria-hidden="true">
      <div className="starfield__void" />

      <svg
        className="starfield__svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id={`sf-glow-${glowId}`} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="0.45" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {stars.map((s) => (
          <circle
            key={s.id}
            cx={s.x}
            cy={s.y}
            r={s.r * 0.14}
            fill={s.cyan ? '#7dd3fc' : s.bright ? '#f0f9ff' : '#ffffff'}
            opacity={s.o}
            filter={s.bright ? `url(#sf-glow-${glowId})` : undefined}
          />
        ))}
      </svg>

      {twinkleStars.map((s) => (
        <span
          key={`t-${s.id}`}
          className="starfield__twinkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            animationDelay: `${s.twinkle}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}

      {isHero && (
        <>
          <div className="starfield__orb starfield__orb--blue" />
          <div className="starfield__orb starfield__orb--green" />
          <div className="starfield__horizon" />
        </>
      )}

      <div className="starfield__vignette" />
    </div>
  )
})
