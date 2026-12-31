/** Central motion tokens. Durations stay inside the 150–600 ms band. */
export const MOTION = Object.freeze({
  ease: [0.16, 1, 0.3, 1],
  enter: 0.42,
  micro: 0.2,
  stagger: 0.08,
  parallax: 28,
})

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
