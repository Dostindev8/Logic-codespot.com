import { WHATSAPP_NUMBER } from '../config/constants.js'

const websiteUrl = new URL('https://facilitord-web.vercel.app/')
websiteUrl.searchParams.set('utm_source', 'logiccodespot')
websiteUrl.searchParams.set('utm_medium', 'website')
websiteUrl.searchParams.set('utm_campaign', 'facilito_showcase')

const whatsappUrl = new URL(`https://wa.me/${WHATSAPP_NUMBER}`)
whatsappUrl.searchParams.set('text', 'Hola, me interesa conocer Facilito para mi negocio.')

/**
 * @typedef {{ icon: string, label: string, state: 'activo' | 'proximamente' }} FacilitoFeature
 * @typedef {{
 *   badge: string,
 *   title: readonly [string, string, string],
 *   description: string,
 *   tagline: string,
 *   stats: readonly { value: string, label: string }[],
 *   features: readonly FacilitoFeature[],
 *   floatingBadges: readonly string[],
 *   ctas: { primary: { label: string, href: string }, secondary: { label: string, href: string } },
 *   founderMention: { label: string, description: string },
 *   image: { avif: string, webp: string, alt: string, width: number, height: number },
 *   verifiedAt: string
 * }} FacilitoContent
 */

/** @type {FacilitoContent} */
export const FACILITO_CONTENT = Object.freeze({
  badge: 'PRODUCTO ESTRELLA',
  name: 'Facilito',
  title: Object.freeze(['Facilito', 'Tu negocio', 'más organizado']),
  description:
    'Administra ventas, inventario, facturación, clientes y reportes en un solo lugar, desde tu celular o computadora. Sin cuadernos. Sin Excel perdidos.',
  tagline: 'Tu negocio, más simple.',
  stats: Object.freeze([
    Object.freeze({ value: 'Web y móvil', label: 'Desde donde estés' }),
    Object.freeze({ value: 'Sin contrato', label: 'Empieza a tu ritmo' }),
    Object.freeze({ value: 'Transferencia', label: 'Método de pago' }),
  ]),
  features: Object.freeze([
    Object.freeze({ icon: '🛒', label: 'Punto de venta', state: 'activo' }),
    Object.freeze({ icon: '📦', label: 'Inventario', state: 'activo' }),
    Object.freeze({ icon: '🧾', label: 'Facturación', state: 'activo' }),
    Object.freeze({ icon: '👥', label: 'Clientes y proveedores', state: 'activo' }),
    Object.freeze({ icon: '📊', label: 'Reportes', state: 'activo' }),
    Object.freeze({ icon: '🔐', label: 'Usuarios y roles', state: 'activo' }),
    Object.freeze({ icon: '⌛', label: 'e-CF ante la DGII', state: 'proximamente' }),
  ]),
  floatingBadges: Object.freeze(['Inventario al día', 'Punto de venta', 'e-CF · Próximamente']),
  ctas: Object.freeze({
    primary: Object.freeze({ label: 'Conocer Facilito', href: websiteUrl.toString() }),
    secondary: Object.freeze({ label: 'Hablar por WhatsApp', href: whatsappUrl.toString() }),
  }),
  founderMention: Object.freeze({
    label: 'Facilito',
    description: 'Gestión sencilla para negocios dominicanos',
  }),
  image: Object.freeze({
    avif: '/images/facilito/facilito-phone.avif',
    webp: '/images/facilito/facilito-phone.webp',
    alt: 'Vista móvil de Facilito con inventario y facturación en pantalla',
    width: 350,
    height: 590,
  }),
  verifiedAt: '2026-11-14',
})

const contentIsValid =
  FACILITO_CONTENT.title.length === 3 &&
  FACILITO_CONTENT.stats.length === 3 &&
  FACILITO_CONTENT.features.length === 7 &&
  FACILITO_CONTENT.features.every((feature) =>
    ['activo', 'proximamente'].includes(feature.state),
  ) &&
  FACILITO_CONTENT.ctas.primary.href.startsWith('https://') &&
  FACILITO_CONTENT.ctas.secondary.href.startsWith('https://wa.me/') &&
  /^\d{4}-\d{2}-\d{2}$/.test(FACILITO_CONTENT.verifiedAt)

if (!contentIsValid) {
  throw new Error('El contenido de Facilito no cumple el esquema esperado.')
}
