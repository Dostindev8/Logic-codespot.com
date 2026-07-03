import { memo } from 'react'

/**
 * SpaceX-style ambient section background — purely decorative, zero layout impact.
 * variant: hero | services | stats | benefits | factp | portfolio | contact | founder | deep
 */
export default memo(function SectionBackdrop({
  variant = 'deep',
  showGrid = true,
  showStars = true,
  orbsOnly = false,
}) {
  return (
    <div className="section-backdrop" aria-hidden="true">
      {!orbsOnly && (
        <div className={`section-backdrop__base section-backdrop__base--${variant}`} />
      )}
      {showStars && !orbsOnly && <div className="section-backdrop__stars" />}
      <div className={`section-backdrop__orb section-backdrop__orb--a section-backdrop__orb--${variant}`} />
      <div className={`section-backdrop__orb section-backdrop__orb--b section-backdrop__orb--${variant}`} />
      {showGrid && !orbsOnly && <div className="section-backdrop__grid" />}
      {!orbsOnly && <div className="section-backdrop__noise" />}
    </div>
  )
})
