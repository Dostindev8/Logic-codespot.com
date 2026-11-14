import { FACILITO_CONTENT } from "../content/facilito.js";

/** Project previews: public MP4s or an external live-site link. */
export const SHOWREELS = [
  {
    id: "site-facilito",
    href: FACILITO_CONTENT.ctas.primary.href,
    poster: "/images/facilito/facilito-hero.webp",
    title: "Facilito — Visita el sitio",
    label: "Sitio web",
  },
  {
    id: "vid-tienda",
    src: "/Videos/LCS-Tienda.mp4",
    poster: "/projects/nuevos/lcs-tienda-01.webp",
    title: "Vendelette — Tienda en línea",
    label: "E-commerce",
  },
  {
    id: "vid-tienda-2",
    src: "/Videos/Tienda2.mp4",
    poster: "/Vendelette2.webp",
    title: "E-commerce — Flujo de venta",
    label: "E-commerce",
  },
  {
    id: "vid-oferta",
    src: "/Videos/OfertaLCS.mp4",
    poster: "/Logiccoded.webp",
    title: "Logic Code Spot — Oferta de servicios",
    label: "LCS",
  },
  {
    id: "vid-rentcar",
    src: "/Videos/RentCar.mp4",
    poster: "/img/dashboard.webp",
    title: "RentCar — Plataforma de alquiler",
    label: "RentCar",
  },
]
