/**
 * Lightweight click tracking — only fires if a host analytics bridge exists.
 * Does NOT install third-party cookies. Safe no-op without Vercel Analytics / GA.
 */

const ALLOWED = new Set(['click_instagram', 'click_whatsapp', 'click_telefono'])

export function trackEvent(name, props = {}) {
  if (!ALLOWED.has(name)) return
  try {
    if (typeof window === 'undefined') return
    if (typeof window.va === 'function') {
      window.va('event', { name, ...props })
      return
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, props)
    }
  } catch {
    /* never break UX for analytics */
  }
}

/** Delegate clicks from [data-analytics] attributes (capture once). */
export function bindAnalyticsDelegation() {
  if (typeof document === 'undefined') return () => {}
  const onClick = (event) => {
    const el = event.target?.closest?.('[data-analytics]')
    if (!el) return
    const name = el.getAttribute('data-analytics')
    if (name) trackEvent(name)
  }
  document.addEventListener('click', onClick, { passive: true })
  return () => document.removeEventListener('click', onClick)
}
