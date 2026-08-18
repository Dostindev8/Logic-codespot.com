/** Skip cinematic intro only when already seen this tab, or user prefers reduced motion. */

export function shouldSkipIntro() {
  try {
    if (sessionStorage.getItem('lcs_intro_seen') === 'true') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  } catch {
    return false
  }
  return false
}
