/**
 * Lightweight brand atmosphere — mountain silhouette + neon frames + tech ring.
 * Used behind Navbar / Footer / Stats without heavy image assets.
 */
export default function BrandGlowBackground({
  variant = 'footer',
  intensity = 0.35,
  showRing = true,
  showFloor = true,
}) {
  const isNav = variant === 'nav'

  return (
    <div
      className={`brand-glow brand-glow--${variant}`}
      style={{ '--brand-glow-i': intensity }}
      aria-hidden="true"
    >
      <div className="brand-glow__mountains" />
      <div className="brand-glow__mist" />
      {!isNav && <div className="brand-glow__corner brand-glow__corner--tl" />}
      <div className="brand-glow__corner brand-glow__corner--bl" />
      <div className="brand-glow__corner brand-glow__corner--br" />
      {showRing && (
        <div className="brand-glow__ring">
          <img src="/LCS.png" alt="" className="brand-glow__ring-logo" width={48} height={48} />
        </div>
      )}
      {showFloor && (
        <div className="brand-glow__floor">
          <span className="brand-glow__dot brand-glow__dot--a" />
          <span className="brand-glow__dot brand-glow__dot--b" />
          <span className="brand-glow__dot brand-glow__dot--c" />
          <span className="brand-glow__dot brand-glow__dot--d" />
        </div>
      )}
      <div className="brand-glow__streaks" />
    </div>
  )
}
