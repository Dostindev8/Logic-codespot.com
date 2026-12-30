import { existsSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const refs = [
  '/LCS.png', '/dostin.jpeg', '/image1.webp', '/image1.jpeg', '/image2.webp', '/image2.jpeg',
  '/image3.webp', '/image3.jpeg', '/image4.webp', '/image4.jpeg', '/newFactP.webp', '/newFactP.jpeg',
  '/Vendelette2.webp', '/Vendelette2.png', '/VendoraRD.webp', '/VendoraRD.png',
  '/Cobranza.webp', '/Cobranza.jpeg', '/Goprize.webp', '/Goprize.jpeg',
  '/Robin.webp', '/Robin.jpeg', '/Robin2.webp', '/Robin2.jpeg',
  '/Logiccoded.webp', '/Logiccoded.png',
  '/img/dashboard.webp', '/img/dashboard.png', '/img/hero-dashboard.webp', '/img/hero-dashboard.png',
  '/img/client-batallando.webp', '/img/client-goprize.webp',
  '/projects/nuevos/factp-proveedores-01.webp', '/projects/nuevos/vaping-chiller-inventario-01.webp',
  '/projects/nuevos/cruza-rd-01.webp', '/projects/nuevos/traded-01.webp',
  '/projects/nuevos/canela-coach-ecosystem-01.webp', '/projects/nuevos/a-training-center-01.webp',
  '/projects/nuevos/a-training-center-live-01.webp', '/projects/nuevos/lcs-tienda-01.webp',
  '/projects/nuevos/sweet-grace-01.webp', '/projects/nuevos/christmas-by-you-01.webp',
  '/projects/nuevos/ultron-01.webp', '/projects/nuevos/antisismo-01.webp',
  '/projects/nuevos/factp-live-01.webp',
  '/projects/nuevos/buen-sabor-01.webp',
  '/Videos/FactP.mp4', '/Videos/LCS-Tienda.mp4', '/Videos/Tienda2.mp4', '/Videos/OfertaLCS.mp4', '/Videos/RentCar.mp4',
  '/Videos/ATrainingCenter.mp4',
  '/robots.txt', '/sitemap.xml', '/site.webmanifest',
  '/images/facilito/facilito-mark.avif', '/images/facilito/facilito-mark.webp', '/images/facilito/facilito-mark.png',
  '/img/brand/founder-portrait.avif', '/img/brand/founder-portrait.webp', '/img/brand/founder-portrait.jpg',
  '/images/planets/earth_atmos_2048.jpg', '/images/planets/earth_lights_2048.png',
  '/images/planets/earth_clouds_1024.png', '/images/planets/earth_normal_2048.jpg',
  '/images/planets/earth_specular_2048.jpg',
  '/LCS.png',
]
const missing = refs.filter((r) => !existsSync(join(root, 'public', r.replace(/^\//, '').replace(/\//g, '\\'))))
if (missing.length) {
  console.error('MISSING', missing)
  process.exit(1)
}
console.log(`asset-audit: ${refs.length} referenced files present`)
