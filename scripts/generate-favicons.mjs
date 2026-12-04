import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const src = 'public/LCS.png'
const outDir = 'public/icons'
mkdirSync(outDir, { recursive: true })

const meta = await sharp(src).metadata()
console.log(`source: ${meta.width}x${meta.height} ${meta.format}`)

const sizes = [48, 96, 192, 512]
for (const size of sizes) {
  const dest = join(outDir, `icon-${size}.png`)
  await sharp(src)
    .resize(size, size, { fit: 'contain', background: { r: 6, g: 14, b: 30, alpha: 1 } })
    .png({ compressionLevel: 9 })
    .toFile(dest)
  console.log(`wrote ${dest}`)
}

// Multi-size ICO for Google's default /favicon.ico probe
await sharp(src)
  .resize(48, 48, { fit: 'contain', background: { r: 6, g: 14, b: 30, alpha: 1 } })
  .png()
  .toFile('public/favicon-48.png')

await sharp(src)
  .resize(32, 32, { fit: 'contain', background: { r: 6, g: 14, b: 30, alpha: 1 } })
  .toFormat('png')
  .toFile('public/favicon.ico.png')

// True ICO container via PNG pack (browsers accept PNG-in-ICO; Google accepts 48 PNG link + root ico)
// Write a real .ico by embedding 48px PNG bytes with minimal ICO header
import { readFileSync, writeFileSync } from 'node:fs'
const png48 = readFileSync('public/favicon-48.png')
const header = Buffer.alloc(22)
header.writeUInt16LE(0, 0) // reserved
header.writeUInt16LE(1, 2) // type icon
header.writeUInt16LE(1, 4) // count
header.writeUInt8(48, 6) // width
header.writeUInt8(48, 7) // height
header.writeUInt8(0, 8) // colors
header.writeUInt8(0, 9) // reserved
header.writeUInt16LE(1, 10) // planes
header.writeUInt16LE(32, 12) // bit count
header.writeUInt32LE(png48.length, 14)
header.writeUInt32LE(22, 18)
writeFileSync('public/favicon.ico', Buffer.concat([header, png48]))
console.log('wrote public/favicon.ico')
