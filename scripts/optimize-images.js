import sharp from 'sharp'
import { readdirSync, statSync } from 'fs'
import { join, extname, dirname, basename } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const EXTS = new Set(['.png', '.jpg', '.jpeg'])
const SKIP = new Set(['LCS.png']) // brand mark — leave untouched

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) walk(p, acc)
    else if (EXTS.has(extname(name).toLowerCase()) && !SKIP.has(name)) acc.push(p)
  }
  return acc
}

async function run() {
  const files = walk(root)
  for (const file of files) {
    const st = statSync(file)
    if (st.size < 80_000) continue
    const out = join(dirname(file), `${basename(file, extname(file))}.webp`)
    await sharp(file)
      .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 78, effort: 4 })
      .toFile(out)
    const after = statSync(out).size
    console.log(`${basename(file)} ${(st.size / 1024).toFixed(0)}KB → ${basename(out)} ${(after / 1024).toFixed(0)}KB`)
  }
}

run().catch((err) => {
  console.error(err.message)
  process.exit(1)
})
