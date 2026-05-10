import sharp from 'sharp'
import { writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const logoPath = join(__dirname, '..', 'public', 'LCS.png')

async function run() {
  const before = await sharp(logoPath).metadata()
  console.log(`Input:  ${before.width}×${before.height} | channels:${before.channels} | alpha:${before.hasAlpha}`)

  const buffer = await sharp(logoPath)
    .trim({ threshold: 15 })
    .sharpen({ sigma: 1.4, m1: 1.2, m2: 0.6 })
    .normalize()
    .png({ compressionLevel: 6 })
    .toBuffer()

  writeFileSync(logoPath, buffer)

  const after = await sharp(logoPath).metadata()
  console.log(`Output: ${after.width}×${after.height}`)
  console.log('✓ Logo fixed and saved to public/LCS.png')
}

run().catch(err => {
  console.error('sharp failed:', err.message)
  process.exit(1)
})
