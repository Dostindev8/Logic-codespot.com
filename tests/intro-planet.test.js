import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const intro = readFileSync(join(root, 'src/components/IntroScene/IntroScene.jsx'), 'utf8')

describe('intro planet assets', () => {
  it('loads Earth maps from the site, including the night lights', () => {
    const maps = [
      'earth_atmos_2048.jpg',
      'earth_lights_2048.png',
      'earth_clouds_1024.png',
      'earth_normal_2048.jpg',
      'earth_specular_2048.jpg',
    ]

    for (const file of maps) {
      assert.equal(intro.includes(`/images/planets/${file}`), true)
      assert.equal(existsSync(join(root, 'public/images/planets', file)), true)
    }

    assert.equal(intro.includes('raw.githubusercontent.com'), false)
    assert.equal(intro.includes('night.jpg'), false)
    assert.equal(intro.includes('fitCameraScale'), true)
  })
})
