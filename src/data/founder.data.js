/** @typedef {{ id: string, label: string, description: string }} FounderRow */

export const FOUNDER_CARD = Object.freeze({
  name: 'Dostin Santana',
  role: 'FULLSTACK DEVELOPER & FOUNDER',
  meta: '25 años • República Dominicana',
  initials: 'DS',
  pill: 'CEO & FOUNDER',
  footer: 'LCS • 2024 • FOUNDER • RD',
  watermark: '</> Logic Code Spot',
  photo: Object.freeze({
    avif: '/img/brand/founder-portrait.avif',
    webp: '/img/brand/founder-portrait.webp',
    jpg: '/img/brand/founder-portrait.jpg',
    alt: 'Dostin Santana, fundador de Logic Code Spot',
    width: 320,
    height: 320,
  }),
  logo: Object.freeze({
    src: '/LCS.png',
    width: 444,
    height: 397,
    alt: '',
  }),
  chips: Object.freeze(['React', 'Node.js', 'C# / .NET', 'MongoDB', 'TypeScript', 'IA Tools']),
  rows: Object.freeze([
    Object.freeze({
      id: 'facilito',
      label: 'Facilito',
      description: 'Gestión sencilla para negocios dominicanos',
    }),
    Object.freeze({
      id: 'ia',
      label: 'IA Integrada',
      description: 'Automatización con modelos de lenguaje',
    }),
    Object.freeze({
      id: 'latam',
      label: 'Expansión Latam',
      description: 'Soluciones para toda la región',
    }),
  ]),
})

const cardIsValid =
  FOUNDER_CARD.chips.length === 6 &&
  FOUNDER_CARD.rows.length === 3 &&
  FOUNDER_CARD.photo.jpg.startsWith('/img/')

if (!cardIsValid) {
  throw new Error('El contenido de la tarjeta del fundador no cumple el esquema esperado.')
}
