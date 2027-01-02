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
      'earth_day_2k.jpg',
      'earth_day_4k.jpg',
      'earth_day_8k.jpg',
      'earth_night_2k.jpg',
      'earth_night_4k.jpg',
      'earth_night_8k.jpg',
      'earth_specular_2k.jpg',
      'earth_specular_4k.jpg',
      'earth_caribbean_4k.jpg',
      'earth_clouds_1024.png',
    ]

    const cinematic = readFileSync(join(root, 'src/components/IntroScene/cinematic.js'), 'utf8')
    assert.match(cinematic, /earth_day_\$\{quality\}/)
    assert.match(cinematic, /earth_night_\$\{quality\}/)
    assert.match(cinematic, /earth_caribbean_4k\.jpg/)
    assert.match(cinematic, /earth_clouds_1024\.png/)
    for (const file of maps) {
      assert.equal(existsSync(join(root, 'public/images/planets', file)), true)
    }

    assert.equal(intro.includes('raw.githubusercontent.com'), false)
    assert.equal(intro.includes('night.jpg'), false)
    assert.equal(intro.includes('fitCameraScale'), true)
  })

  it('does not pin the featured comet to a fixed screen point', () => {
    assert.equal(intro.includes('desiredComet'), false)
    assert.equal(intro.includes('featured && !cinemaRef.current'), false)
    assert.match(intro, /featuredCometPoint/)
  })
})
