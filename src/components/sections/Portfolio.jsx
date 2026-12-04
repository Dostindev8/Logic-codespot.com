import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { WA } from "../../config/site";
import SectionBackdrop from "../ui/SectionBackdrop";
import ProjectMedia from "../ui/ProjectMedia";
import VideoGrid from "../ui/VideoGrid";
import { FACILITO_CONTENT } from "../../content/facilito";
import {
  FiSettings,
  FiBarChart2,
  FiSmartphone,
  FiCreditCard,
  FiPlayCircle,
  FiArrowRight,
} from "react-icons/fi";
import { HiSquares2X2, HiOutlineBuildingStorefront } from "react-icons/hi2";
import { IoGameControllerOutline } from "react-icons/io5";
import { LuDumbbell } from "react-icons/lu";

const projects = [
  {
    id: "facilito",
    img: "/images/facilito/facilito-hero.webp",
    cat: "Sistemas",
    title: "Facilito – Gestión para tu negocio",
    desc: "Ventas, inventario, facturación, clientes y reportes en una plataforma para administrar tu negocio desde la web o el celular.",
    color: "#16a875",
    tall: true,
    href: FACILITO_CONTENT.ctas.primary.href,
    live: true,
  },
  {
    id: "vendelette",
    img: "/Vendelette2.webp",
    fallbackSrc: "/VendoraRD.webp",
    cat: "Dashboard",
    title: "Vendelette – E-commerce",
    desc: "Tu negocio en línea en minutos. Plataforma de tiendas virtuales con integración nativa a WhatsApp y pagos seguros.",
    color: "#7c5cff",
    tall: true,
    href: "https://vendelette.vercel.app/",
    live: true,
  },
  {
    id: "cobranza",
    img: "/Cobranza.webp",
    fallbackSrc: "/Cobranza.jpeg",
    cat: "Fintech",
    title: "Cobranza App",
    desc: "Convierte la cobranza en resultados. Segmentación inteligente, seguimiento multicanal y recuperación automatizada 24/7.",
    color: "#10b981",
    tall: true,
    live: true,
  },
  {
    id: "dashboard",
    img: "/img/dashboard.webp",
    fallbackSrc: "/img/dashboard.png",
    cat: "Dashboard",
    title: "Panel de Control Inteligente",
    desc: "Visualiza métricas, ventas y tendencias en tiempo real con un panel elegante y funcional.",
    color: "#3b82f6",
    tall: true,
  },
  {
    id: "facilito-inventario",
    img: "/images/facilito/facilito-phone.webp",
    cat: "Dashboard",
    title: "Facilito — Inventario",
    desc: "Consulta las existencias de tu negocio desde el celular y mantén los productos organizados en un solo lugar.",
    color: "#16a875",
    tall: false,
    href: FACILITO_CONTENT.ctas.primary.href,
    live: true,
  },
  {
    id: "vaping-chiller",
    img: "/projects/nuevos/vaping-chiller-inventario-01.webp",
    cat: "Dashboard",
    title: "Vaping Chiller — Inventario",
    desc: "Panel admin de inventario: stock, precios, movimientos y filtros por marca, con experiencia dark glass.",
    color: "#ff4d6d",
    tall: false,
  },
  {
    id: "facilito-facturacion",
    img: "/images/facilito/facilito-phone.webp",
    cat: "Sistemas",
    title: "Facilito — Facturación",
    desc: "Registra facturas y cobros en orden. La facturación electrónica (e-CF) ante la DGII aparece como próximamente en el sitio de Facilito.",
    color: "#16a875",
    tall: false,
    href: FACILITO_CONTENT.ctas.primary.href,
    live: true,
  },
  {
    id: "movil",
    img: "/image4.webp",
    fallbackSrc: "/image4.jpeg",
    cat: "Móvil",
    title: "Gestión desde Cualquier Lugar",
    desc: "Cotiza, factura y gestiona tu negocio desde tu dispositivo móvil, 24/7.",
    color: "#38bdf8",
    tall: false,
  },
  {
    id: "goprize",
    img: "/Goprize.webp",
    fallbackSrc: "/Goprize.jpeg",
    cat: "Sistemas",
    title: "Goprize",
    desc: "Plataforma interactiva para sorteos y engagement. Experiencias digitales hechas a medida para marcas locales.",
    color: "#a78bfa",
    tall: true,
  },
  {
    id: "robin",
    img: "/Robin.webp",
    fallbackSrc: "/Robin.jpeg",
    cat: "Dashboard",
    title: "Robin — Análisis y datos",
    desc: "Sistema de análisis e innovación continua para tomar decisiones con información clara y en tiempo real.",
    color: "#22d3ee",
    tall: true,
  },
  {
    id: "cruza-rd",
    img: "/projects/nuevos/cruza-rd-01.webp",
    cat: "Juegos",
    title: "Cruza RD",
    desc: "Runner urbano 100% dominicano. Esquiva OMSA, motos y taxis, recolecta mangú y pica pollo, y conviértete en el mejor. Próximamente en iOS y Android.",
    color: "#ce1126",
    tall: true,
  },
  {
    id: "traded",
    img: "/projects/nuevos/traded-01.webp",
    cat: "Fintech",
    title: "TRADED",
    desc: "Análisis, señales y gestión de riesgo. Identidad visual y producto fintech para trading con claridad y control.",
    color: "#32cd32",
    tall: true,
  },
  {
    id: "canela-coach",
    img: "/projects/nuevos/canela-coach-ecosystem-01.webp",
    cat: "Fitness",
    title: "Canela Coach",
    desc: "Plataforma de coaching profesional: clientes, planes, dietas, videos y agente IA. Dashboard web + app móvil para progreso real.",
    color: "#22d3ee",
    tall: true,
  },
  {
    id: "a-training-center",
    img: "/projects/nuevos/a-training-center-01.webp",
    cat: "Fitness",
    title: "A Training Center",
    desc: "Sitio oficial del gimnasio: horarios, planes, servicios y contacto. Diseño dark-mode, navegación rápida y experiencia responsive.",
    color: "#3b82f6",
    tall: true,
  },
];

const CATS = [
  { id: "Todos", Icon: HiSquares2X2 },
  { id: "Sistemas", Icon: FiSettings },
  { id: "Dashboard", Icon: FiBarChart2 },
  { id: "Móvil", Icon: FiSmartphone },
  { id: "Juegos", Icon: IoGameControllerOutline },
  { id: "Fintech", Icon: FiCreditCard },
  { id: "Fitness", Icon: LuDumbbell },
  { id: "Videos", Icon: FiPlayCircle },
];

const CAT_STYLE = {
  Sistemas: { color: "#22c55e", Icon: HiOutlineBuildingStorefront },
  Dashboard: { color: "#3b82f6", Icon: FiBarChart2 },
  Fintech: { color: "#22c55e", Icon: FiCreditCard },
  Móvil: { color: "#38bdf8", Icon: FiSmartphone },
  Juegos: { color: "#f43f5e", Icon: IoGameControllerOutline },
  Fitness: { color: "#22d3ee", Icon: LuDumbbell },
};

const springSoft = { type: "spring", stiffness: 280, damping: 28 };
const easeOutExpo = [0.16, 1, 0.3, 1];

function ProjectCard({ p, i, filter, reduceMotion }) {
  const wrapRef = useRef(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 22, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 180, damping: 22, mass: 0.4 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-4, 4]);

  const onMove = useCallback(
    (e) => {
      if (reduceMotion || !wrapRef.current) return;
      if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
      const r = wrapRef.current.getBoundingClientRect();
      px.set((e.clientX - r.left) / r.width - 0.5);
      py.set((e.clientY - r.top) / r.height - 0.5);
    },
    [px, py, reduceMotion],
  );

  const onLeave = useCallback(() => {
    px.set(0);
    py.set(0);
  }, [px, py]);

  const cat = CAT_STYLE[p.cat] ?? { color: p.color, Icon: FiSettings };
  const CatIcon = cat.Icon;

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
      transition={{
        ...(reduceMotion ? { duration: 0.01 } : springSoft),
        delay: reduceMotion ? 0 : Math.min(i * 0.05, 0.35),
        layout: { duration: reduceMotion ? 0 : 0.38, ease: easeOutExpo },
      }}
      className={`pf-card ${p.tall ? "tall" : ""}`}
    >
      <motion.div
        ref={wrapRef}
        className="pf-card-tilt"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={
          reduceMotion
            ? undefined
            : { rotateX, rotateY, transformPerspective: 980 }
        }
      >
      <div className="pf-img-wrap">
        <ProjectMedia
          poster={p.img}
          alt={p.title}
          priority={i === 0 && filter === "Todos"}
          fallbackSrc={p.fallbackSrc}
        />
        {p.live && (
          <span className="pf-live-badge">
            <span className="pf-live-dot" aria-hidden="true" />
            En Vivo
          </span>
        )}
      </div>
      <div className="pf-body">
        <div className="pf-head">
          <span
            className="pf-tile"
            aria-hidden="true"
            style={{ "--cat": cat.color }}
          >
            <CatIcon size={24} />
          </span>
          <div className="pf-head-text">
            <span className="pf-cat" style={{ "--cat": cat.color }}>
              {p.cat}
            </span>
            <h3 className="pf-title">{p.title}</h3>
          </div>
          <a
            href={p.href || WA.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="pf-arrow"
            aria-label={p.href ? `Visitar ${p.title}` : `Quiero algo similar a ${p.title} — WhatsApp`}
          >
            <FiArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
        <p className="pf-desc">{p.desc}</p>
      </div>
      </motion.div>
    </motion.article>
  );
}

export default function Portfolio() {
  const [headerRef, headerVisible] = useScrollAnimation();
  const [filter, setFilter] = useState("Todos");
  const reduceMotion = useReducedMotion();
  const sentinelRef = useRef(null);
  const [stuck, setStuck] = useState(false);

  const showProjects = filter !== "Videos";
  const showVideos = filter === "Todos" || filter === "Videos";

  const filtered = useMemo(
    () =>
      filter === "Todos" || filter === "Videos"
        ? projects
        : projects.filter((p) => p.cat === filter),
    [filter],
  );

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting),
      { threshold: 0, rootMargin: "-72px 0px 0px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const selectFilter = useCallback((cat, btn) => {
    setFilter(cat);
    btn?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, []);

  return (
    <section
      id="portafolio"
      className="section-spacing"
      style={{ position: "relative", overflowX: "clip" }}
    >
      <SectionBackdrop variant="portfolio" />
      <style>{`
        .pf-filters-sentinel { height: 1px; width: 100%; pointer-events: none; }
        .pf-filters-wrap {
          position: sticky;
          top: 4.25rem;
          z-index: 24;
          margin: 0 -0.5rem 2.5rem;
          padding: 0.55rem 0.5rem 0.7rem;
          transition: background 0.35s, box-shadow 0.35s, border-color 0.35s;
          border-bottom: 1px solid transparent;
        }
        .pf-filters-wrap.is-stuck {
          background: linear-gradient(
            180deg,
            rgba(6, 14, 30, 0.96) 0%,
            rgba(10, 22, 40, 0.9) 78%,
            rgba(6, 14, 30, 0.4) 100%
          );
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom-color: rgba(59, 130, 246, 0.28);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
        }
        @media (min-width: 1024px) {
          .pf-filters-wrap { top: 4.75rem; margin-bottom: 3.5rem; }
        }
        .pf-filters {
          display: flex; flex-wrap: nowrap; justify-content: flex-start;
          gap: 0.55rem; overflow-x: auto; -webkit-overflow-scrolling: touch;
          scroll-snap-type: x mandatory;
          scrollbar-width: none; padding: 0.15rem 0.25rem 0.35rem;
        }
        .pf-filter-btn { scroll-snap-align: center; }
        .pf-filters::-webkit-scrollbar { display: none; }
        @media (min-width: 768px) {
          .pf-filters { flex-wrap: wrap; justify-content: center; overflow: visible; }
        }
        .pf-filter-btn {
          position: relative; display: inline-flex; align-items: center; gap: .5rem;
          min-height: 44px; padding: 0 1.15rem; border-radius: 9999px;
          border: 1px solid rgba(148, 163, 184, 0.22);
          background: rgba(15, 23, 42, 0.55);
          backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
          color: rgba(226, 232, 240, 0.82); font-size: 0.84rem; font-weight: 600;
          flex-shrink: 0; white-space: nowrap; cursor: pointer;
          font-family: var(--font-heading);
          transition: color 0.25s, border-color 0.25s, box-shadow .25s;
        }
        .pf-filter-btn:hover { color: #fff; border-color: rgba(96,165,250,0.55); }
        .pf-filter-btn:focus-visible { outline: 2px solid #22d3ee; outline-offset: 2px; }
        .pf-filter-btn.active { color: #fff; border-color: transparent; }
        .pf-filter-pill {
          position: absolute; inset: 0; border-radius: 9999px; z-index: 0;
          background: linear-gradient(180deg, rgba(37, 99, 235, 0.45), rgba(30, 64, 175, 0.35));
          border: 1px solid rgba(96, 165, 250, 0.85);
          box-shadow: 0 0 22px rgba(59, 130, 246, 0.55), inset 0 1px 0 rgba(255,255,255,0.15);
        }
        .pf-filter-label, .pf-filter-icon { position: relative; z-index: 1; display: inline-flex; }
        .pf-masonry {
          display: grid; grid-template-columns: 1fr; gap: 1.5rem;
        }
        @media (min-width: 768px) { .pf-masonry { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .pf-masonry { grid-template-columns: repeat(3, 1fr); gap: 1.75rem; } }
        .pf-card {
          position: relative; border-radius: 22px;
          background: transparent; border: none;
          text-decoration: none; color: inherit;
        }
        .pf-card-tilt {
          position: relative; border-radius: 22px; overflow: hidden;
          background: linear-gradient(180deg, rgba(15, 30, 60, 0.75), rgba(8, 16, 34, 0.9));
          border: 1px solid rgba(59, 130, 246, 0.35);
          box-shadow: 0 0 0 1px rgba(34,211,238,0.06), 0 18px 50px rgba(0,0,0,0.45), 0 0 26px rgba(59,130,246,0.12);
          display: flex; flex-direction: column; height: 100%;
          transform-style: preserve-3d;
          transition: border-color .3s, box-shadow .3s;
        }
        @media (hover: hover) and (pointer: fine) {
          .pf-card:hover .pf-card-tilt {
            border-color: rgba(34, 211, 238, 0.7);
            box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 36px rgba(34, 211, 238, 0.28);
          }
          .pf-card:hover .pf-media img { transform: scale(1.03); }
        }
        @media (prefers-reduced-motion: reduce) {
          .pf-card, .pf-card-tilt { transform: none !important; }
          .pf-card:hover .pf-media img { transform: none; }
        }
        .pf-img-wrap {
          position: relative; width: 100%;
          aspect-ratio: 16 / 11;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden; flex-shrink: 0;
          background:
            radial-gradient(70% 60% at 50% 100%, rgba(59,130,246,0.28), transparent 70%),
            linear-gradient(180deg, var(--lcs-navy-950), var(--lcs-navy-800));
          border-bottom: 1px solid rgba(59,130,246,0.25);
          padding: 0.75rem;
        }
        .pf-media {
          position: relative; width: 100%; height: 100%;
          display: flex; align-items: center; justify-content: center;
        }
        .pf-media img {
          width: 100%; height: 100%;
          object-fit: contain; object-position: center;
          display: block; background: transparent;
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .pf-live-badge {
          position: absolute; top: 0.85rem; right: 0.85rem; z-index: 2;
          display: inline-flex; align-items: center; gap: .4rem;
          font-size: 0.72rem; font-weight: 700;
          color: #4ade80; background: rgba(5, 20, 14, 0.85);
          border: 1px solid rgba(34,197,94,0.55);
          box-shadow: 0 0 12px rgba(34,197,94,0.3);
          padding: 0.3rem 0.7rem; border-radius: 9999px;
          font-family: var(--font-heading);
        }
        .pf-live-dot {
          width: 7px; height: 7px; border-radius: 50%; background: #22c55e;
          box-shadow: 0 0 8px #22c55e; animation: pfPulse 2s ease-in-out infinite;
        }
        @keyframes pfPulse { 0%,100% { opacity: 1; } 50% { opacity: .45; } }
        @media (prefers-reduced-motion: reduce) { .pf-live-dot { animation: none; } }
        .pf-body { padding: 1.35rem 1.4rem 1.6rem; position: relative; z-index: 1; flex: 1; display: flex; flex-direction: column; gap: .9rem; }
        .pf-head { display: flex; align-items: flex-start; gap: .9rem; }
        .pf-head-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: .45rem; }
        .pf-tile {
          width: 52px; height: 52px; flex-shrink: 0; border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          color: var(--cat);
          background: color-mix(in srgb, var(--cat) 14%, transparent);
          border: 1px solid color-mix(in srgb, var(--cat) 55%, transparent);
          box-shadow: 0 0 16px color-mix(in srgb, var(--cat) 35%, transparent);
        }
        .pf-cat {
          font-size: 0.66rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em;
          padding: 0.25rem 0.65rem; border-radius: 6px; display: inline-flex; width: fit-content;
          font-family: var(--font-heading);
          color: var(--cat);
          background: color-mix(in srgb, var(--cat) 16%, transparent);
          border: 1px solid color-mix(in srgb, var(--cat) 40%, transparent);
        }
        .pf-title {
          font-family: var(--font-heading); font-size: 1.12rem; font-weight: 700; color: #fff;
          line-height: 1.3; margin: 0;
        }
        .pf-arrow {
          width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: #e2e8f0; text-decoration: none;
          border: 1.5px solid rgba(96, 165, 250, 0.55);
          background: rgba(15, 23, 42, 0.6);
          transition: border-color .25s, box-shadow .25s, color .25s, transform .25s;
        }
        .pf-arrow:hover, .pf-arrow:focus-visible {
          color: #22d3ee; border-color: #22d3ee; transform: translateX(2px);
          box-shadow: 0 0 16px rgba(34,211,238,0.45); outline: none;
        }
        .pf-desc { font-size: 0.9rem; line-height: 1.65; color: rgba(203, 213, 225, 0.82); margin: 0; }
        @media (max-width: 639px) {
          .pf-body { padding: 1.15rem 1.1rem 1.35rem; }
          .pf-title { font-size: 1.04rem; }
          .pf-desc { font-size: 0.875rem; }
          .pf-filters-wrap { margin-bottom: 1.75rem; top: 3.85rem; }
        }
        .pf-head-wrap { text-align: center; }
        .pf-eyebrow {
          display: inline-flex; padding: .4rem 1.1rem; border-radius: 999px;
          font-family: var(--font-heading); font-size: .75rem; font-weight: 800; letter-spacing: .14em;
          color: #e0f2fe; background: rgba(14, 30, 64, 0.7);
          border: 1px solid rgba(34, 211, 238, 0.7);
          box-shadow: 0 0 16px rgba(34, 211, 238, 0.4), inset 0 0 10px rgba(34,211,238,0.15);
          margin-bottom: 1.25rem;
        }
        .pf-h2 {
          font-family: var(--font-heading); font-weight: 800; color: #fff;
          font-size: clamp(2rem, 5vw, 3.25rem); letter-spacing: -0.035em; line-height: 1.1; margin: 0 0 1.1rem;
        }
        .pf-h2-accent {
          position: relative; display: inline-block; color: #22c55e;
          text-shadow: 0 0 22px rgba(34,197,94,0.45);
        }
        .pf-h2-accent::after {
          content: ""; position: absolute; left: 4%; right: 4%; bottom: -0.12em; height: 3px; border-radius: 3px;
          background: linear-gradient(90deg, transparent, #22c55e 20%, #4ade80 80%, transparent);
          box-shadow: 0 0 12px rgba(34,197,94,0.8);
        }
        .pf-lead {
          max-width: 40rem; margin: 0 auto 2.5rem; color: rgba(226,232,240,0.82);
          font-size: clamp(.95rem, 1.6vw, 1.06rem); line-height: 1.65;
        }
        .pf-empty {
          grid-column: 1 / -1;
          text-align: center;
          padding: 3rem 1.5rem;
          border-radius: 20px;
          border: 1px dashed var(--border-subtle);
          color: var(--text-muted);
          font-size: 1rem;
        }
      `}</style>

      <div className="container-xl relative z-10">
        <div
          ref={headerRef}
          className={`pf-head-wrap sa ${headerVisible ? "in" : ""}`}
        >
          <span className="pf-eyebrow">PORTAFOLIO</span>
          <h2 className="pf-h2">
            Lo que hemos <span className="pf-h2-accent">construido</span>
          </h2>
          <p className="pf-lead">
            Cada proyecto refleja nuestra dedicación a la excelencia — desde
            dashboards fiscales, fintech, fitness y juegos
            con identidad dominicana.
          </p>
        </div>

        <div ref={sentinelRef} className="pf-filters-sentinel" aria-hidden="true" />
        <div className={`pf-filters-wrap${stuck ? " is-stuck" : ""}`}>
          <div className="pf-filters" role="tablist" aria-label="Filtrar portafolio">
            {CATS.map(({ id, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                onClick={(e) => selectFilter(id, e.currentTarget)}
                className={`pf-filter-btn ${filter === id ? "active" : ""}`}
              >
                {filter === id && !reduceMotion && (
                  <motion.span
                    layoutId="pf-cat-pill"
                    className="pf-filter-pill"
                    transition={springSoft}
                  />
                )}
                {filter === id && reduceMotion && <span className="pf-filter-pill" />}
                <span className="pf-filter-icon" aria-hidden="true"><Icon size={16} /></span>
                <span className="pf-filter-label">{id}</span>
              </button>
            ))}
          </div>
        </div>

        {showProjects && (
          <div className="pf-masonry">
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                filtered.map((p, i) => (
                  <ProjectCard
                    key={p.id}
                    p={p}
                    i={i}
                    filter={filter}
                    reduceMotion={reduceMotion}
                  />
                ))
              ) : (
                <p className="pf-empty" role="status">
                  Pronto: más proyectos en esta categoría
                </p>
              )}
            </AnimatePresence>
          </div>
        )}

        {showVideos && <VideoGrid withProjects={showProjects} />}
      </div>
    </section>
  );
}
