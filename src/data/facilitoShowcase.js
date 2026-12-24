const plansUrl = new URL('https://facilitord-web.vercel.app/precios')
plansUrl.searchParams.set('utm_source', 'logiccodespot')
plansUrl.searchParams.set('utm_medium', 'website')
plansUrl.searchParams.set('utm_campaign', 'facilito_showcase')

/**
 * @typedef {{ name: string, qty: string, bar: number, status: string }} FacilitoStockRow
 */

/** Demo inventory shown in the product preview. Not live stock. */
export const FACILITO_SHOWCASE = Object.freeze({
  brand: 'Facilito',
  logo: Object.freeze({
    avif: '/images/facilito/facilito-mark.avif',
    webp: '/images/facilito/facilito-mark.webp',
    png: '/images/facilito/facilito-mark.png',
    width: 256,
    height: 256,
    alt: 'Logo de Facilito',
  }),
  planCta: Object.freeze({
    label: 'Elige un plan',
    href: plansUrl.toString(),
  }),
  chargeLabel: 'Cobrar',
  inventory: Object.freeze({
    title: 'Inventario al día',
    body: 'Sabe qué tienes y qué te falta, sin contar a mano.',
    rows: Object.freeze([
      Object.freeze({ name: 'Arroz 5 lb', qty: '4 u.', bar: 16, status: 'Bajo' }),
      Object.freeze({ name: 'Habichuelas', qty: '22 u.', bar: 65, status: '' }),
      Object.freeze({ name: 'Azúcar 2 lb', qty: '31 u.', bar: 83, status: '' }),
    ]),
  }),
  billing: Object.freeze({
    title: 'Facturación sin enredos',
    body: 'Emite facturas, registra cobros y deja tus números en orden. La facturación electrónica ante la DGII (e-CF) va próximamente.',
  }),
})

const showcaseIsValid =
  FACILITO_SHOWCASE.inventory.rows.length === 3 &&
  FACILITO_SHOWCASE.inventory.rows.every((row) => row.bar > 0 && row.bar <= 100) &&
  FACILITO_SHOWCASE.planCta.href.startsWith('https://facilitord-web.vercel.app/precios') &&
  FACILITO_SHOWCASE.billing.body.includes('próximamente')

if (!showcaseIsValid) {
  throw new Error('El contenido de la vista de Facilito no cumple el esquema esperado.')
}
