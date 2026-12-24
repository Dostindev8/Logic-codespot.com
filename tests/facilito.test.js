import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { FACILITO_CONTENT } from '../src/content/facilito.js'
import { WHATSAPP_NUMBER } from '../src/config/constants.js'
import { SHOWREELS } from '../src/data/showreels.js'

describe('contenido de Facilito', () => {
  it('mantiene una presentación móvil con funciones futuras separadas de las activas', () => {
    assert.equal(FACILITO_CONTENT.title.length, 3)
    assert.equal(FACILITO_CONTENT.features.filter(({ state }) => state === 'activo').length, 6)
    assert.deepEqual(
      FACILITO_CONTENT.features.filter(({ state }) => state === 'proximamente').map(({ label }) => label),
      ['e-CF ante la DGII'],
    )
    assert.equal(FACILITO_CONTENT.image.width, 350)
    assert.equal(FACILITO_CONTENT.image.height, 590)
  })

  it('usa enlaces seguros y deriva WhatsApp del número existente', () => {
    const website = new URL(FACILITO_CONTENT.ctas.primary.href)
    const whatsapp = new URL(FACILITO_CONTENT.ctas.secondary.href)

    assert.equal(website.origin, 'https://facilitord-web.vercel.app')
    assert.equal(website.searchParams.get('utm_source'), 'logiccodespot')
    assert.equal(website.searchParams.get('utm_medium'), 'website')
    assert.equal(website.searchParams.get('utm_campaign'), 'facilito_showcase')
    assert.equal(whatsapp.hostname, 'wa.me')
    assert.equal(whatsapp.pathname.slice(1), WHATSAPP_NUMBER)
    assert.match(whatsapp.searchParams.get('text'), /Facilito/)
  })

  it('representa Facilito como enlace al sitio, no como un video inventado', () => {
    const preview = SHOWREELS.find(({ id }) => id === 'site-facilito')

    assert.ok(preview)
    assert.equal(preview.href, FACILITO_CONTENT.ctas.primary.href)
    assert.equal('src' in preview, false)
    const factp = SHOWREELS.find(({ id }) => id === 'site-factp')
    assert.ok(factp)
    assert.equal(factp.href, 'https://factp.vercel.app/login')
    assert.equal('src' in factp, false)
  })
})
