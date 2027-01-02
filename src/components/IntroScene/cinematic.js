/** Deterministic intro camera math. Elapsed time only, never frame count. */

export const EARTH_RADIUS = 5
export const EARTH_KM = 6371
export const SD_LAT = 18.4861
export const SD_LON = -69.9312
export const MIN_ALT_KM = 650
export const CINEMA_MS = 6800

export const CARIBBEAN_UV = {
  u0: (-76 + 180) / 360,
  u1: (-66 + 180) / 360,
  v0: (16 + 90) / 180,
  v1: (22 + 90) / 180,
}

export function clamp01(t) {
  return Math.min(1, Math.max(0, t))
}

export function smoothstep(t) {
  const x = clamp01(t)
  return x * x * (3 - 2 * x)
}

/** Radius-1 spherical position used by Three.js equirectangular UVs. */
export function latLonToLocal(latDeg, lonDeg, radius = 1) {
  const lat = (latDeg * Math.PI) / 180
  const lon = (lonDeg * Math.PI) / 180
  const cl = Math.cos(lat)
  return {
    x: cl * Math.cos(lon) * radius,
    y: Math.sin(lat) * radius,
    z: -cl * Math.sin(lon) * radius,
  }
}

export function kmToScene(km) {
  return EARTH_RADIUS * (km / EARTH_KM)
}

export function minCameraDistance() {
  return EARTH_RADIUS + kmToScene(MIN_ALT_KM)
}

/** h(t) = h0 * (h1/h0)^ease(t). Altitudes are above the surface. */
export function logAltitude(h0, h1, t) {
  const start = Math.max(h0, 1e-4)
  const end = Math.max(h1, 1e-4)
  return start * (end / start) ** smoothstep(t)
}

export function pickEarthQuality(width, cores, memoryGb) {
  const w = Number(width) || 1280
  const c = Number(cores) || 4
  const m = Number(memoryGb) || 4
  if (w < 768 || c <= 4) return '2k'
  if (w >= 1280 && c >= 8 && m >= 8) return '8k'
  return '4k'
}

export function earthMaps(quality) {
  const spec = quality === '8k' ? '4k' : quality
  return {
    day: `/images/planets/earth_day_${quality}.jpg`,
    night: `/images/planets/earth_night_${quality}.jpg`,
    specular: `/images/planets/earth_specular_${spec}.jpg`,
    clouds: '/images/planets/earth_clouds_1024.png',
    normal: '/images/planets/earth_normal_2048.jpg',
    caribbean: '/images/planets/earth_caribbean_4k.jpg',
  }
}

/** Distancia de reposo para que la Tierra ocupe 43 % del alto o 68 % del ancho. */
export function restCameraDistance(fovDeg, aspect, radius = EARTH_RADIUS) {
  const safeAspect = Number.isFinite(aspect) && aspect > 0 ? aspect : 1
  const t = Math.tan((fovDeg * Math.PI) / 360)
  if (safeAspect < 1) return radius / (0.68 * t * safeAspect)
  return radius / (0.43 * t)
}

/** One crossing of the featured comet. Time-based, never a held screen point. */
export const FEATURED_COMET_CROSS_MS = 8000

export function featuredCometLane(width, height) {
  const w = Number(width) || 1280
  const h = Number(height) || 720
  const portrait = h > w && h >= 500
  if (portrait) {
    return {
      enter: { x: 110, y: 2 },
      start: { x: 94, y: 16 },
      end: { x: 78, y: 40 },
      exit: { x: 70, y: 112 },
    }
  }
  return {
    enter: { x: 118, y: 4 },
    start: { x: 100, y: 16 },
    end: { x: 78, y: 48 },
    exit: { x: 70, y: 112 },
  }
}

function mixPoint(a, b, t) {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  }
}

export function featuredCometPoint(width, height, elapsedMs, durationMs = FEATURED_COMET_CROSS_MS) {
  const duration = Math.max(1, Number(durationMs) || FEATURED_COMET_CROSS_MS)
  const elapsed = Number(elapsedMs)
  const safeElapsed = Number.isFinite(elapsed) ? elapsed : 0
  const cycle = ((safeElapsed % duration) + duration) % duration
  const t = cycle / duration
  const lane = featuredCometLane(width, height)
  let point
  if (t < 0.14) point = mixPoint(lane.enter, lane.start, t / 0.14)
  else if (t < 0.86) point = mixPoint(lane.start, lane.end, (t - 0.14) / 0.72)
  else point = mixPoint(lane.end, lane.exit, (t - 0.86) / 0.14)
  return { x: point.x, y: point.y, t }
}

export function cinemaSample(elapsedMs, h0) {
  const t = Math.max(0, elapsedMs)
  const minH = kmToScene(MIN_ALT_KM)
  const startH = Math.max(h0, minH + 0.4)
  let altitude = startH
  let align = 0
  let ui = 1
  let veil = 0
  let fade = 0
  let streak = 0
  let shake = 0

  if (t < 800) {
    const u = smoothstep(t / 800)
    ui = 1 - u
    altitude = startH * (1 + 0.045 * u)
  } else if (t < 2800) {
    const u = smoothstep((t - 800) / 2000)
    ui = 0
    align = u
    altitude = startH * 1.045
  } else if (t < 5200) {
    const u = (t - 2800) / 2400
    ui = 0
    align = 1
    altitude = logAltitude(startH * 1.045, minH, u)
    streak = Math.sin(Math.PI * clamp01(u)) * 0.55
    shake = Math.sin(Math.PI * clamp01(u)) * 0.012
  } else if (t < 6000) {
    const u = smoothstep((t - 5200) / 800)
    ui = 0
    align = 1
    altitude = minH
    veil = u
  } else {
    const u = smoothstep((t - 6000) / 800)
    ui = 0
    align = 1
    altitude = minH
    veil = 1
    fade = u
  }

  return {
    done: t >= CINEMA_MS,
    altitude: Math.max(altitude, minH),
    distance: EARTH_RADIUS + Math.max(altitude, minH),
    align,
    ui,
    veil,
    fade,
    streak,
    shake,
  }
}
