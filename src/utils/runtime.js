/** Skip the intro only when this tab already entered the site. Reduced motion still shows the intro, then a 300 ms fade. */

export function shouldSkipIntro() {
  try {
    if (sessionStorage.getItem('lcs_intro_seen') === 'true') return true
  } catch {
    return false
  }
  return false
}
