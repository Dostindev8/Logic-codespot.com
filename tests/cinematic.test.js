import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  CINEMA_MS,
  EARTH_RADIUS,
  SD_LAT,
  SD_LON,
  cinemaSample,
  latLonToLocal,
  logAltitude,
  minCameraDistance,
  pickEarthQuality,
  restCameraDistance,
  FEATURED_COMET_CROSS_MS,
  featuredCometPoint,
} from '../src/components/IntroScene/cinematic.js'

describe('cinematic earth math', () => {
  it('places the prime meridian on +X and 90E on -Z', () => {
    const greenwich = latLonToLocal(0, 0, 1)
    assert.ok(Math.abs(greenwich.x - 1) < 1e-9)
    assert.ok(Math.abs(greenwich.z) < 1e-9)
    const east = latLonToLocal(0, 90, 1)
    assert.ok(Math.abs(east.z + 1) < 1e-9)
  })

  it('keeps Santo Domingo on the unit sphere in the western hemisphere', () => {
    const p = latLonToLocal(SD_LAT, SD_LON, 1)
    const len = Math.hypot(p.x, p.y, p.z)
    assert.ok(Math.abs(len - 1) < 1e-9)
    assert.ok(p.x > 0)
    assert.ok(p.z > 0)
    assert.ok(p.y > 0)
  })

  it('descends on a log curve and never crosses the 650 km floor', () => {
    assert.equal(logAltitude(4, 1, 0), 4)
    assert.ok(Math.abs(logAltitude(4, 1, 1) - 1) < 1e-9)
    const mid = cinemaSample(4000, 6)
    assert.ok(mid.distance >= minCameraDistance() - 1e-9)
    const end = cinemaSample(CINEMA_MS, 6)
    assert.equal(end.done, true)
    assert.ok(Math.abs(end.distance - minCameraDistance()) < 1e-6)
    assert.ok(end.distance > EARTH_RADIUS)
  })

  it('frames Earth at 43 percent of desktop height and 68 percent of portrait width', () => {
    const desktop = restCameraDistance(45, 16 / 9, EARTH_RADIUS)
    const portrait = restCameraDistance(45, 375 / 812, EARTH_RADIUS)
    const t = Math.tan((45 * Math.PI) / 360)
    assert.ok(Math.abs(EARTH_RADIUS / (desktop * t) - 0.43) < 1e-9)
    assert.ok(Math.abs(EARTH_RADIUS / (portrait * t * (375 / 812)) - 0.68) < 1e-9)
    assert.ok(portrait > desktop)
  })

  it('picks 2k on a small screen and 8k on a strong desktop', () => {
    assert.equal(pickEarthQuality(390, 8, 8), '2k')
    assert.equal(pickEarthQuality(1440, 8, 8), '8k')
    assert.equal(pickEarthQuality(1280, 6, 8), '4k')
  })

  it('moves the featured comet along its lane instead of holding one point', () => {
    const start = featuredCometPoint(1280, 720, 0)
    const later = featuredCometPoint(1280, 720, 2500)
    const portraitStart = featuredCometPoint(375, 812, 0)
    const portraitLater = featuredCometPoint(375, 812, 2500)
    assert.ok(Math.hypot(later.x - start.x, later.y - start.y) > 6)
    assert.ok(Math.hypot(portraitLater.x - portraitStart.x, portraitLater.y - portraitStart.y) > 6)
    const wrapped = featuredCometPoint(1280, 720, FEATURED_COMET_CROSS_MS)
    assert.ok(Math.abs(wrapped.x - start.x) < 1e-9)
    assert.ok(Math.abs(wrapped.y - start.y) < 1e-9)
    const mid = featuredCometPoint(1280, 720, FEATURED_COMET_CROSS_MS * 0.5)
    assert.ok(mid.x > 70 && mid.x < 105)
    assert.ok(mid.y > 10 && mid.y < 60)
  })
})
