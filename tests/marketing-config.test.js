import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  SITE_URL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  WHATSAPP_E164,
  WHATSAPP_URL,
  TELEFONO_VISIBLE,
  PHONE_TEL,
  SITE_LEGAL_NAME,
} from '../src/config/constants.js'

describe('marketing single source of truth', () => {
  it('usa el dominio canónico www', () => {
    assert.equal(SITE_URL, 'https://www.logicodespot.com')
  })

  it('usa el Instagram oficial con trailing slash', () => {
    assert.equal(INSTAGRAM_URL, 'https://www.instagram.com/logicodespot/')
    assert.equal(INSTAGRAM_HANDLE, '@logicodespot')
  })

  it('usa WhatsApp E.164 y wa.me únicos', () => {
    assert.equal(WHATSAPP_E164, '18494737963')
    assert.equal(TELEFONO_VISIBLE, '+1 849-473-7963')
    assert.equal(PHONE_TEL, 'tel:+18494737963')
    const wa = new URL(WHATSAPP_URL)
    assert.equal(wa.hostname, 'wa.me')
    assert.equal(wa.pathname, '/18494737963')
    assert.match(wa.searchParams.get('text') || '', /Logic Code Spot/)
  })

  it('expone el nombre legal para JSON-LD', () => {
    assert.equal(SITE_LEGAL_NAME, 'Logic Code Spot Software Solutions')
  })
})
