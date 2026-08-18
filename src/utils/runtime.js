/** Capability checks — never throw (private mode / old browsers). */

export function shouldSkipIntro() {
  try {
    if (sessionStorage.getItem('lcs_intro_seen') === 'true') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    const conn = navigator.connection
    if (conn?.saveData) return true
    if (conn?.effectiveType && /2g/.test(String(conn.effectiveType))) return true
    // Mobile 3D intro is the #1 cause of “the site is slow”
    if (window.matchMedia('(max-width: 767px)').matches) return true
  } catch {
    return true
  }
  return false
}

export function getIntroQuality() {
  try {
    const cores = navigator.hardwareConcurrency || 4
    const mem = navigator.deviceMemory || 4
    const mobile = window.matchMedia('(max-width: 1023px)').matches
    if (mobile || cores <= 4 || mem <= 4) return 'lite'
    return 'full'
  } catch {
    return 'lite'
  }
}
