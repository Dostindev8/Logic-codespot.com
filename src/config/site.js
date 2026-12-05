/**
 * Single source of truth for LCS marketing site content.
 * Extends constants.js — do not invent URLs; leave null when unknown.
 */
import {
  BUSINESS_NAME,
  TAGLINE,
  EMAIL,
  PHONE,
  PHONE_TEL,
  TELEFONO_VISIBLE,
  WHATSAPP_E164,
  WHATSAPP_NUMBER,
  WHATSAPP_HELLO,
  WHATSAPP_URL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  LINKEDIN_URL,
  SITE_URL as CANONICAL_SITE_URL,
  SITE_NAME as CANONICAL_SITE_NAME,
  SITE_LEGAL_NAME,
  buildWhatsAppUrl,
} from './constants'
import { FACILITO_CONTENT } from '../content/facilito'

export { EMAIL, PHONE_TEL, TELEFONO_VISIBLE, INSTAGRAM_HANDLE, WHATSAPP_URL, SITE_LEGAL_NAME }

/** Canonical production origin — one source for meta, sitemap, robots, JSON-LD. */
/** Must match Vercel Production domain (www). Apex + vercel.app redirect here. */
export const SITE_URL = CANONICAL_SITE_URL
export const SITE_NAME = CANONICAL_SITE_NAME

export const SITE = Object.freeze({
  name: BUSINESS_NAME,
  legalName: SITE_LEGAL_NAME,
  tagline: TAGLINE,
  url: SITE_URL,
  email: EMAIL,
  phone: PHONE,
  phoneTel: PHONE_TEL,
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappE164: WHATSAPP_E164,
  instagramUrl: INSTAGRAM_URL,
  instagramHandle: INSTAGRAM_HANDLE,
  locale: 'es-DO',
  year: () => new Date().getFullYear(),
})

export function waUrl(message) {
  return buildWhatsAppUrl(message)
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
  {
    id: 'instagram',
    label: 'Instagram',
    href: INSTAGRAM_URL,
    ariaLabel: `Abrir Instagram de Logic Code Spot (${INSTAGRAM_HANDLE})`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: LINKEDIN_URL,
    ariaLabel: 'Abrir LinkedIn de Dostin Santana',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: GITHUB_URL,
    ariaLabel: 'Abrir GitHub de Dostindev8',
  },
  {
    id: 'email',
    label: 'Correo',
    href: `mailto:${EMAIL}`,
    ariaLabel: `Enviar correo a ${EMAIL}`,
  },
  { id: 'youtube', label: 'YouTube', href: null, ariaLabel: 'YouTube — por confirmar' },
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
