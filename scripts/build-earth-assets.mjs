/**
 * One-shot local processor: NASA rasters and Natural Earth outline
 * become site textures and the footer map. Sources stay out of git.
 */
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

sharp.cache(false)
sharp.concurrency(1)

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'tmp-captures', 'nasa')
const out = join(root, 'public', 'images', 'planets')
mkdirSync(out, { recursive: true })

async function resizeJpeg(input, width, height, dest, quality) {
  await sharp(input)
    .resize(width, height, { fit: 'fill', kernel: 'lanczos3' })
    .jpeg({ quality, mozjpeg: true })
    .toFile(dest)
}

async function resizePng(input, width, height, dest) {
  await sharp(input)
    .resize(width, height, { fit: 'fill', kernel: 'lanczos3' })
    .png({ compressionLevel: 9 })
    .toFile(dest)
}

/** Ocean mask from the day map: bright specular where water is blue and dark. */
async function writeSpecular(dayPath, dest, width, height) {
  const { data, info } = await sharp(dayPath)
    .resize(width, height, { fit: 'fill' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const mask = Buffer.alloc(info.width * info.height)
  for (let i = 0, p = 0; i < data.length; i += 3, p += 1) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const water = b > r + 8 && b > g - 6 && b > 28 && r < 140
    mask[p] = water ? Math.min(255, 90 + (b - r)) : 8
  }
  await sharp(mask, { raw: { width: info.width, height: info.height, channels: 1 } })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(dest)
}

function projectRing(ring, box) {
  const [minLon, minLat, maxLon, maxLat] = box
  const w = 240
  const h = 170
  const pad = 16
  return ring.map(([lon, lat]) => {
    const x = pad + ((lon - minLon) / (maxLon - minLon)) * (w - pad * 2)
    const y = pad + ((maxLat - lat) / (maxLat - minLat)) * (h - pad * 2)
    return [Number(x.toFixed(2)), Number(y.toFixed(2))]
  })
}

function ringToPath(points) {
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]},${p[1]}`).join(' ') + ' Z'
}

function buildMap() {
  const geo = JSON.parse(readFileSync(join(src, 'ne_50m_admin_0_countries.geojson'), 'utf8'))
  const feature = geo.features.find((f) => f.properties.ADMIN === 'Dominican Republic')
  if (!feature) throw new Error('Dominican Republic outline missing')
  const ring = feature.geometry.coordinates[0]
  let minLon = Infinity
  let minLat = Infinity
  let maxLon = -Infinity
  let maxLat = -Infinity
  for (const [lon, lat] of ring) {
    minLon = Math.min(minLon, lon)
    minLat = Math.min(minLat, lat)
    maxLon = Math.max(maxLon, lon)
    maxLat = Math.max(maxLat, lat)
  }
  const box = [minLon - 0.15, minLat - 0.12, maxLon + 0.15, maxLat + 0.12]
  const points = projectRing(ring, box)
  const path = ringToPath(points)

  const places = [
    ['Santo Domingo', -69.9312, 18.4861],
    ['Santiago', -70.6970, 19.4517],
    ['Punta Cana', -68.4055, 18.5601],
    ['Puerto Plata', -70.6884, 19.7934],
    ['Barahona', -71.0997, 18.2085],
    ['La Romana', -68.9728, 18.4273],
    ['San Francisco', -70.3310, 19.3010],
    ['San Pedro', -69.3060, 18.4539],
  ]
  const nodes = places.map(([name, lon, lat]) => {
    const [x, y] = projectRing([[lon, lat]], box)[0]
    return { name, x, y }
  })

  const moduleSrc = `/** Generated from Natural Earth 1:50m Admin 0. Do not edit by hand. */
export const DR_VIEWBOX = '0 0 240 170'
export const DR_LAND_PATH = ${JSON.stringify(path)}
export const DR_NODES = ${JSON.stringify(nodes, null, 2)}
export const DR_LINKS = [[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[1,6],[2,5],[3,1]]
`
  writeFileSync(join(root, 'src', 'components', 'layout', 'drOutline.js'), moduleSrc)
  console.log('map nodes', nodes.length, 'path chars', path.length)
}

async function cropCaribbean() {
  // B1 tile: lon -90..0, lat 90..0, 21600 px. 500 m/px at the equator of the tile grid.
  const tile = join(src, 'blue-B1.jpg')
  const meta = await sharp(tile, { limitInputPixels: false }).metadata()
  const lon0 = -90
  const lat1 = 90
  const span = 90
  const west = -76
  const east = -66
  const north = 22
  const south = 16
  const left = Math.round(((west - lon0) / span) * meta.width)
  const top = Math.round(((lat1 - north) / span) * meta.height)
  const width = Math.round(((east - west) / span) * meta.width)
  const height = Math.round(((north - south) / span) * meta.height)
  const dest = join(out, 'earth_caribbean_4k.jpg')
  await sharp(tile, { limitInputPixels: false })
    .extract({ left, top, width, height })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(dest)
  console.log('caribbean crop', { left, top, width, height, tile: meta.width })
}

async function main() {
  const day = join(src, 'blue-21600.jpg')
  const night = join(src, 'black-3km.jpg')
  await resizeJpeg(day, 2048, 1024, join(out, 'earth_day_2k.jpg'), 84)
  await resizeJpeg(day, 4096, 2048, join(out, 'earth_day_4k.jpg'), 84)
  await resizeJpeg(day, 8192, 4096, join(out, 'earth_day_8k.jpg'), 82)
  await resizeJpeg(night, 2048, 1024, join(out, 'earth_night_2k.jpg'), 84)
  await resizeJpeg(night, 4096, 2048, join(out, 'earth_night_4k.jpg'), 84)
  await resizeJpeg(night, 8192, 4096, join(out, 'earth_night_8k.jpg'), 82)
  await writeSpecular(day, join(out, 'earth_specular_2k.jpg'), 2048, 1024)
  await writeSpecular(day, join(out, 'earth_specular_4k.jpg'), 4096, 2048)
  await cropCaribbean()
  buildMap()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
