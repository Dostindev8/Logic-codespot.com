import { existsSync } from 'fs'
import { spawnSync } from 'child_process'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const required = [
  'public/LCS.png',
  'public/img/dashboard.png',
  'index.html',
  'src/App.jsx',
  'src/main.jsx',
  'vite.config.js',
  'vercel.json',
]

const missing = required.filter((p) => !existsSync(join(root, p)))
if (missing.length) {
  console.error('Missing required files:\n' + missing.map((m) => `  - ${m}`).join('\n'))
  process.exit(1)
}

const assets = spawnSync('node', ['scripts/audit-assets.mjs'], { cwd: root, stdio: 'inherit', shell: true })
if (assets.status !== 0) process.exit(assets.status ?? 1)

const build = spawnSync('npm', ['run', 'build'], { cwd: root, stdio: 'inherit', shell: true })
if (build.status !== 0) process.exit(build.status ?? 1)

console.log('verify: assets present + production build OK')
