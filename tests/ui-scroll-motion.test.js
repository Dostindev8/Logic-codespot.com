import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const services = readFileSync(new URL('../src/components/sections/Services.jsx', import.meta.url), 'utf8')
const navbar = readFileSync(new URL('../src/components/layout/Navbar.jsx', import.meta.url), 'utf8')
const navHook = readFileSync(new URL('../src/hooks/useScrollAwareNav.js', import.meta.url), 'utf8')
const footer = readFileSync(new URL('../src/components/layout/Footer.jsx', import.meta.url), 'utf8')
const site = readFileSync(new URL('../src/config/site.js', import.meta.url), 'utf8')
const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')

describe('mejora UI local', () => {
  it('escribe ERP empresarial y no deja el typo anterior', () => {
    assert.match(services, /ERP empresarial/)
    assert.doesNotMatch(services, /empreserial/)
  })

  it('el scroll-spy ya no depende de un rAF que StrictMode puede cancelar', () => {
    assert.match(navbar, /setActiveSection\(current\)/)
    assert.match(navHook, /rafRef\.current = null/)
  })

  it('el footer conserva correo, teléfono y redes con nombres accesibles', () => {
    assert.match(footer, /Enviar email a/)
    assert.match(footer, /Llamar a Logic Code Spot/)
    assert.match(footer, /aria-label="Redes sociales"/)
    assert.match(footer, /FOOTER_COPY\.ctaButton/)
    assert.match(site, /Agendar demo/)
  })

  it('los botones de acción usan el verde oscuro de contraste', () => {
    assert.match(css, /--c-action: #166534/)
    assert.match(css, /html\.js \.sa:not\(\.in\)/)
  })
})
