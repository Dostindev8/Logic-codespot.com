/**
 * Client-safe Instagram feed loader. Talks only to same-origin /api/instagram.
 * Captions are treated as untrusted plain text (never dangerouslySetInnerHTML).
 */

/**
 * @typedef {{
 *   id: string,
 *   mediaType: string,
 *   permalink: string,
 *   imageUrl: string,
 *   caption: string,
 *   timestamp: string | null,
 * }} InstagramPost
 */

/**
 * @returns {Promise<{ ok: boolean, reason: string | null, posts: InstagramPost[] }>}
 */
export async function fetchInstagramFeed() {
  try {
    const res = await fetch('/api/instagram', {
      method: 'GET',
      headers: { Accept: 'application/json' },
      credentials: 'same-origin',
    })
    if (!res.ok) {
      return { ok: false, reason: `http_${res.status}`, posts: [] }
    }
    const data = await res.json()
    const posts = Array.isArray(data?.posts)
      ? data.posts.filter(
          (p) =>
            p &&
            typeof p.id === 'string' &&
            typeof p.permalink === 'string' &&
            typeof p.imageUrl === 'string',
        )
      : []
    return {
      ok: Boolean(data?.ok) && posts.length > 0,
      reason: typeof data?.reason === 'string' ? data.reason : null,
      posts,
    }
  } catch {
    return { ok: false, reason: 'network', posts: [] }
  }
}

/** Relative ES date for UI (presentation only). */
export function formatRelativeEs(iso) {
  if (!iso) return ''
  const then = Date.parse(iso)
  if (Number.isNaN(then)) return ''
  const diffSec = Math.round((then - Date.now()) / 1000)
  const rtf = new Intl.RelativeTimeFormat('es', { numeric: 'auto' })
  const abs = Math.abs(diffSec)
  if (abs < 60) return rtf.format(Math.round(diffSec / 1), 'second')
  if (abs < 3600) return rtf.format(Math.round(diffSec / 60), 'minute')
  if (abs < 86400) return rtf.format(Math.round(diffSec / 3600), 'hour')
  if (abs < 86400 * 30) return rtf.format(Math.round(diffSec / 86400), 'day')
  if (abs < 86400 * 365) return rtf.format(Math.round(diffSec / (86400 * 30)), 'month')
  return rtf.format(Math.round(diffSec / (86400 * 365)), 'year')
}

export function captionAlt(caption, max = 100) {
  const clean = String(caption || '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!clean) return 'Publicación de Instagram de Logic Code Spot'
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean
}
