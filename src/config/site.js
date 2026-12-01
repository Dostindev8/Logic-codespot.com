/**
 * Single source of truth for LCS marketing site content.
 * Extends constants.js — do not invent URLs; leave null when unknown.
 */
import {
  BUSINESS_NAME,
  TAGLINE,
  EMAIL,
  PHONE,
  WHATSAPP_NUMBER,
  WHATSAPP_HELLO,
  INSTAGRAM_URL,
  LINKEDIN_URL,
} from './constants'
import { FACILITO_CONTENT } from '../content/facilito'

export { EMAIL }

/** Canonical production origin — one source for meta, sitemap, robots, JSON-LD. */
/** Must match Vercel Production domain (currently www until apex is set Primary). */
export const SITE_URL = 'https://www.logicodespot.com'
export const SITE_NAME = BUSINESS_NAME

export const SITE = Object.freeze({
  name: BUSINESS_NAME,
  tagline: TAGLINE,
  url: SITE_URL,
  email: EMAIL,
  phone: PHONE,
  whatsappNumber: WHATSAPP_NUMBER,
  locale: 'es-DO',
  year: () => new Date().getFullYear(),
})

export function waUrl(message) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
}

export const WA = Object.freeze({
  hello: WHATSAPP_HELLO,
  demo: waUrl('Hola 👋 quiero agendar una demo gratuita con Logic Code Spot.'),
  portfolio: waUrl('Hola 👋 vi su portafolio y me gustaría algo similar para mi negocio.'),
})

/** @type {{ label: string, href: string, icon: string }[]} */
export const NAV_LINKS = Object.freeze([
  { label: 'Inicio', href: '#inicio', icon: 'home' },
  { label: 'Servicios', href: '#servicios', icon: 'gear' },
  { label: 'Facilito', href: '#facilito', icon: 'cube' },
  { label: 'Portafolio', href: '#portafolio', icon: 'folder' },
  { label: 'Cotizar', href: '#cotizar', icon: 'calc' },
  { label: 'Fundador', href: '#contacto', icon: 'users' },
])

export const SERVICE_SUBLINKS = Object.freeze([
  { label: 'Facturación Electrónica', href: '#servicios' },
  { label: 'Tiendas E-commerce', href: '#servicios' },
  { label: 'Páginas Web', href: '#servicios' },
  { label: 'Software a Medida', href: '#servicios' },
])

export const COMPANY_LINKS = Object.freeze([
  { label: FACILITO_CONTENT.name, href: '#facilito' },
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'Cotizar', href: '#cotizar' },
  { label: 'Fundador', href: '#contacto' },
])

/**
 * Socials — null href = POR CONFIRMAR (render disabled, no dead # links)
 */
export const GITHUB_URL = 'https://github.com/Dostindev8'

export const SOCIALS = Object.freeze([
  { id: 'instagram', label: 'Instagram', href: INSTAGRAM_URL },
  { id: 'linkedin', label: 'LinkedIn', href: LINKEDIN_URL },
  { id: 'github', label: 'GitHub', href: GITHUB_URL },
  { id: 'email', label: 'Correo', href: `mailto:${EMAIL}` },
  { id: 'youtube', label: 'YouTube', href: null },
])

export const FOUNDER = Object.freeze({
  /** Circular avatar / card portrait — face crop only */
  photo: '/img/brand/founder-portrait.jpg',
  /** Full-bleed section background — sharp desk scene, no person crop */
  background: '/img/founder-desk.jpg',
  alt: 'Dostin Santana, fundador de Logic Code Spot',
})

export const FOOTER_COPY = Object.freeze({
  mission:
    'Transformamos ideas en software moderno, escalable y optimizado para empresas en República Dominicana.',
  ctaTitle: '¿Listo para escalar?',
  ctaBody: 'Agenda una demo gratuita y transforma tu negocio hoy.',
  ctaButton: 'Agendar demo',
})

export const FACILITO_CTA = FACILITO_CONTENT.ctas.primary
