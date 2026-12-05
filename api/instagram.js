/**
 * Server-only Instagram feed proxy (Meta Graph · Instagram Login).
 * Token never reaches the client bundle. Fallback: empty posts + reason.
 *
 * Docs: https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started
 */

const GRAPH = 'https://graph.instagram.com/v21.0'
const REVALIDATE_SECONDS = 1800
const MEDIA_FIELDS = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp'

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function isHttpUrl(value) {
  if (!isNonEmptyString(value)) return false
  try {
    const u = new URL(value)
    return u.protocol === 'https:' || u.protocol === 'http:'
  } catch {
    return false
  }
}

/**
 * Manual schema gate (same spirit as src/content/facilito.js — no new zod dep).
 * @param {unknown} raw
 */
function parseMediaItem(raw) {
  if (!raw || typeof raw !== 'object') return null
  const item = /** @type {Record<string, unknown>} */ (raw)
  if (!isNonEmptyString(item.id) || !isNonEmptyString(item.media_type) || !isHttpUrl(item.permalink)) {
    return null
  }
  const mediaType = String(item.media_type)
  const mediaUrl = isHttpUrl(item.media_url) ? String(item.media_url) : null
  const thumbUrl = isHttpUrl(item.thumbnail_url) ? String(item.thumbnail_url) : null

  let imageUrl = null
  if (mediaType === 'IMAGE' || mediaType === 'CAROUSEL_ALBUM') {
    imageUrl = mediaUrl || thumbUrl
  } else if (mediaType === 'VIDEO') {
    imageUrl = thumbUrl || mediaUrl
  } else {
    imageUrl = thumbUrl || mediaUrl
  }
  if (!imageUrl) return null

  const caption = isNonEmptyString(item.caption) ? String(item.caption).slice(0, 280) : ''
  const timestamp = isNonEmptyString(item.timestamp) ? String(item.timestamp) : null

  return {
    id: String(item.id),
    mediaType,
    permalink: String(item.permalink),
    imageUrl,
    caption,
    timestamp,
  }
}

function json(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', `s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=86400`)
  res.end(JSON.stringify(body))
}

function logServerError(code, err) {
  const msg = err instanceof Error ? err.message : String(err)
  // Never log the access token
  console.error(`[instagram-feed] ${code}: ${msg}`)
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return json(res, 405, { ok: false, reason: 'method_not_allowed', posts: [] })
  }

  const token = process.env.INSTAGRAM_ACCESS_TOKEN
  if (!isNonEmptyString(token)) {
    logServerError('missing_token', new Error('INSTAGRAM_ACCESS_TOKEN not set'))
    return json(res, 200, { ok: false, reason: 'missing_token', posts: [] })
  }

  try {
    const mediaUrl = new URL(`${GRAPH}/me/media`)
    mediaUrl.searchParams.set('fields', MEDIA_FIELDS)
    mediaUrl.searchParams.set('limit', '6')
    mediaUrl.searchParams.set('access_token', token)

    const upstream = await fetch(mediaUrl, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(12_000),
    })

    if (!upstream.ok) {
      logServerError('upstream_status', new Error(`HTTP ${upstream.status}`))
      return json(res, 200, { ok: false, reason: 'upstream_error', posts: [] })
    }

    const payload = await upstream.json()
    const rows = Array.isArray(payload?.data) ? payload.data : []
    const posts = rows.map(parseMediaItem).filter(Boolean).slice(0, 6)

    if (posts.length === 0) {
      return json(res, 200, { ok: false, reason: 'empty_or_invalid', posts: [] })
    }

    return json(res, 200, { ok: true, reason: null, posts })
  } catch (err) {
    logServerError('fetch_failed', err)
    return json(res, 200, { ok: false, reason: 'fetch_failed', posts: [] })
  }
}
