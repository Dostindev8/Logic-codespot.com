import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { FACILITO_SHOWCASE } from '../src/data/facilitoShowcase.js'
import { FOUNDER_CARD } from '../src/data/founder.data.js'

describe('vista de producto Facilito', () => {
  it('muestra inventario de demostración y deja e-CF como próximamente', () => {
    assert.equal(FACILITO_SHOWCASE.inventory.title, 'Inventario al día')
    assert.equal(FACILITO_SHOWCASE.billing.title, 'Facturación sin enredos')
    assert.match(FACILITO_SHOWCASE.billing.body, /próximamente/)
    assert.deepEqual(
      FACILITO_SHOWCASE.inventory.rows.map((row) => [row.name, row.qty, row.bar, row.status]),
      [
        ['Arroz 5 lb', '4 u.', 16, 'Bajo'],
        ['Habichuelas', '22 u.', 65, ''],
        ['Azúcar 2 lb', '31 u.', 83, ''],
      ],
    )
  })

  it('enlaza Elige un plan al sitio real de Facilito', () => {
    const plans = new URL(FACILITO_SHOWCASE.planCta.href)
    assert.equal(plans.origin, 'https://facilitord-web.vercel.app')
    assert.equal(plans.pathname, '/precios')
    assert.equal(FACILITO_SHOWCASE.planCta.label, 'Elige un plan')
    assert.equal(FACILITO_SHOWCASE.chargeLabel, 'Cobrar')
  })
})

describe('tarjeta del fundador', () => {
  it('conserva los textos exactos y la foto existente', () => {
    assert.equal(FOUNDER_CARD.name, 'Dostin Santana')
    assert.equal(FOUNDER_CARD.role, 'FULLSTACK DEVELOPER & FOUNDER')
    assert.equal(FOUNDER_CARD.meta, '25 años • República Dominicana')
    assert.deepEqual(FOUNDER_CARD.chips, ['React', 'Node.js', 'C# / .NET', 'MongoDB', 'TypeScript', 'IA Tools'])
    assert.equal(FOUNDER_CARD.rows[0].description, 'Gestión sencilla para negocios dominicanos')
    assert.equal(FOUNDER_CARD.footer, 'LCS • 2024 • FOUNDER • RD')
    assert.equal(FOUNDER_CARD.photo.jpg, '/img/brand/founder-portrait.jpg')
  })
})
