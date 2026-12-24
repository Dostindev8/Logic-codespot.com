import { FACILITO_CONTENT } from "../content/facilito.js";
import { FACTP_URL } from "../config/constants.js";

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
    id: "site-sweet-grace",
    href: "https://sweetgrace-rd.vercel.app/",
    poster: "/projects/nuevos/sweet-grace-01.webp",
    title: "Sweet Grace — Tienda de postres",
    label: "E-commerce",
  },
  {
    id: "site-buen-sabor",
    href: "https://menu-digital-buen-sabor.vercel.app/",
    poster: "/projects/nuevos/buen-sabor-01.webp",
    title: "Buen Sabor — Menú digital",
    label: "Página web",
  },
  {
    id: "site-christmas",
    href: "https://christmasbyyou.vercel.app/",
    poster: "/projects/nuevos/christmas-by-you-01.webp",
    title: "ChristmasByYou — Cartas navideñas",
    label: "Página web",
  },
  {
    id: "site-ultron",
    href: "https://jarvis-personal-rho.vercel.app/",
    poster: "/projects/nuevos/ultron-01.webp",
    title: "ULTRON — Asistente personal",
    label: "Software",
  },
  {
    id: "site-atraining",
    href: "https://gym-vn.vercel.app/",
    poster: "/projects/nuevos/a-training-center-live-01.webp",
    title: "A Training Center — Visita el sitio",
    label: "Fitness",
  },
  {
    id: "site-factp",
    href: FACTP_URL,
    poster: "/projects/nuevos/factp-live-01.webp",
    title: "FactP — Visita el sistema",
    label: "Facturación",
  },
  {
    id: "vid-factp",
    src: "/Videos/FactP.mp4",
    poster: "/projects/nuevos/factp-live-01.webp",
    title: "FactP — Recorrido del sistema",
    label: "Facturación",
  },
  {
    id: "vid-atraining",
    src: "/Videos/ATrainingCenter.mp4",
    poster: "/projects/nuevos/a-training-center-live-01.webp",
    title: "A Training Center — Recorrido",
    label: "Fitness",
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
];
