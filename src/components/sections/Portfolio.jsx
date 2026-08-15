import { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { WHATSAPP_HELLO } from "../../config/constants";
import SectionBackdrop from "../ui/SectionBackdrop";
import ProjectMedia, { PortfolioVideo } from "../ui/ProjectMedia";

const WA_PORTFOLIO = WHATSAPP_HELLO.replace(
  encodeURIComponent("Hola 👋 me interesa información sobre sus servicios"),
  encodeURIComponent(
    "Hola 👋 vi su portafolio y me gustaría algo similar para mi negocio.",
  ),
);

const projects = [
  {
    id: "factp",
    img: "/newFactP.jpeg",
    cat: "Sistemas",
    title: "FactP - Facturación Online",
    desc: "Sistema en la nube 100% automatizado, cumple con los requisitos de la DGII. Escaneo de productos, nómina, inventario y más.",
    color: "#22d3ee",
    tall: true,
  },
  {
    id: "vendelette",
    img: "/Vendelette2.png",
    fallbackSrc: "/VendoraRD.png",
    cat: "Sistemas",
    title: "Vendelette - E-commerce",
    desc: "Tu negocio en línea en minutos. Plataforma de tiendas virtuales con integración nativa a WhatsApp y pagos seguros.",
    color: "#7c5cff",
    tall: true,
    href: "https://vendelette.vercel.app/",
    live: true,
  },
  {
    id: "cobranza",
    img: "/Cobranza.jpeg",
    cat: "Sistemas",
    title: "Cobranza App",
    desc: "Convierte la cobranza en resultados. Segmentación inteligente, seguimiento multicanal y recuperación automatizada 24/7.",
    color: "#10b981",
    tall: true,
  },
  {
    id: "dashboard",
    img: "/img/dashboard.png",
    cat: "Dashboard",
    title: "Panel de Control Inteligente",
    desc: "Visualiza métricas, ventas y tendencias en tiempo real con un panel elegante y funcional.",
    color: "#3b82f6",
    tall: true,
  },
  {
    id: "factp-proveedores",
    img: "/projects/nuevos/factp-proveedores-01.webp",
    cat: "Dashboard",
    title: "FactP — Proveedores",
    desc: "Módulo de compras: gestión de proveedores, cuentas por pagar, importación Excel y saldos en tiempo real.",
    color: "#22c55e",
    tall: false,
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
    id: "dgii-reportes",
    img: "/image1.jpeg",
    cat: "Reportes DGII",
    title: "Reportes DGII Automatizados",
    desc: "Generación automática de reportes 606, 607 y 608 conforme a la DGII en segundos.",
    color: "#06b6d4",
    tall: false,
  },
  {
    id: "movil",
    img: "/image4.jpeg",
    cat: "Móvil",
    title: "Gestión desde Cualquier Lugar",
    desc: "Cotiza, factura y gestiona tu negocio desde tu dispositivo móvil, 24/7.",
    color: "#38bdf8",
    tall: false,
  },
  {
    id: "goprize",
    img: "/Goprize.jpeg",
    cat: "Sistemas",
    title: "Goprize",
    desc: "Plataforma interactiva para sorteos y engagement. Experiencias digitales hechas a medida para marcas locales.",
    color: "#a78bfa",
    tall: true,
  },
  {
    id: "robin",
    img: "/Robin.jpeg",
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

const CATS = ["Todos", ...new Set(projects.map((p) => p.cat).filter((c) => c !== "Web")), "Videos"]

const SHOWREELS = [
  { id: "vid-factp", src: "/Videos/FactP.mp4", title: "FactP — Recorrido del sistema", cat: "Sistemas" },
  { id: "vid-tienda", src: "/Videos/LCS-Tienda.mp4", title: "Vendelette — Tienda en línea", cat: "Sistemas" },
  { id: "vid-tienda-2", src: "/Videos/Tienda2.mp4", title: "E-commerce — Flujo de venta", cat: "Sistemas" },
  { id: "vid-oferta", src: "/Videos/OfertaLCS.mp4", title: "Logic Code Spot — Oferta de servicios", cat: "Sistemas" },
  { id: "vid-rentcar", src: "/Videos/RentCar.mp4", title: "RentCar — Plataforma de alquiler", cat: "Sistemas" },
]

const cardMotion = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 16 },
};

export default function Portfolio() {
  const [headerRef, headerVisible] = useScrollAnimation();
  const [filter, setFilter] = useState("Todos");
  const reduceMotion = useReducedMotion();

  const [videosRef, videosVisible] = useScrollAnimation();
  const showProjects = filter !== "Videos";
  const showVideos = filter === "Todos" || filter === "Videos";

  const filtered = useMemo(
    () =>
      filter === "Todos" || filter === "Videos"
        ? projects
        : projects.filter((p) => p.cat === filter),
    [filter],
  );

  return (
    <section
      id="portafolio"
      className="section-spacing"
      style={{
        position: "relative",
        overflowX: "clip",
      }}
    >
      <SectionBackdrop variant="portfolio" />
      <style>{`
        .pf-filters-wrap {
          position: relative;
          z-index: 2;
          margin: 0 -0.5rem 2.5rem;
          padding: 0.15rem 0.5rem 0.35rem;
        }
        @media (min-width: 1024px) {
          .pf-filters-wrap { margin-bottom: 3.5rem; }
        }
        .pf-filters {
          display: flex; flex-wrap: nowrap; justify-content: flex-start;
          gap: 0.6rem; overflow-x: auto; -webkit-overflow-scrolling: touch;
          scrollbar-width: none; padding: 0.15rem 0.25rem 0.35rem;
        }
        .pf-filters::-webkit-scrollbar { display: none; }
        @media (min-width: 768px) {
          .pf-filters { flex-wrap: wrap; justify-content: center; overflow: visible; }
        }
        .pf-filter-btn {
          padding: 0.45rem 1.2rem; border-radius: 9999px; border: 1px solid var(--border-subtle);
          background: transparent; color: var(--text-secondary); font-size: 0.8125rem; font-weight: 600;
          flex-shrink: 0; white-space: nowrap; cursor: pointer;
          font-family: var(--font-heading); transition: color 0.25s, border-color 0.25s, background 0.25s;
        }
        .pf-filter-btn:hover { color: var(--text-primary); border-color: var(--border-glow); }
        .pf-filter-btn.active {
          background: var(--gradient-surface);
          border-color: var(--border-glow); color: var(--text-primary);
        }
        .pf-masonry {
          display: grid; grid-template-columns: 1fr; gap: 2rem;
        }
        @media (min-width: 768px) { .pf-masonry { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1280px) { .pf-masonry { grid-template-columns: repeat(3, 1fr); } }
        .pf-card {
          position: relative; border-radius: 20px; overflow: hidden;
          background: var(--bg-surface); border: 1px solid var(--border-subtle);
          transition: transform 0.35s var(--ease-out-expo), box-shadow 0.35s, border-color 0.35s;
          text-decoration: none; color: inherit; display: flex; flex-direction: column;
        }
        @media (hover: hover) and (pointer: fine) {
          .pf-card:hover {
            transform: translateY(-6px);
            border-color: var(--border-glow);
            box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 40px var(--border-glow);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .pf-card, .pf-card:hover { transform: none; transition: none; }
        }
        .pf-img-wrap {
          position: relative; width: 100%;
          min-height: clamp(220px, 42vw, 320px);
          height: clamp(260px, 48vw, 440px);
          display: flex; align-items: center; justify-content: center;
          overflow: hidden; flex-shrink: 0;
          background: var(--gradient-surface), var(--bg-void);
          padding: 0.75rem;
        }
        .pf-card.tall .pf-img-wrap {
          height: clamp(280px, 52vw, 440px);
        }
        .pf-media {
          position: relative; width: 100%; height: 100%;
          display: flex; align-items: center; justify-content: center;
        }
        .pf-media img {
          width: 100%; height: 100%;
          object-fit: contain; object-position: center;
          display: block; background: transparent;
        }
        .pf-videos {
          margin-top: 0;
        }
        .pf-videos.with-projects {
          margin-top: clamp(3rem, 6vw, 5rem);
          padding-top: clamp(2rem, 4vw, 3rem);
          border-top: 1px solid var(--border-subtle);
        }
        .pf-videos-grid {
          display: grid; grid-template-columns: 1fr; gap: 1.5rem;
        }
        @media (min-width: 768px) { .pf-videos-grid { grid-template-columns: repeat(2, 1fr); } }
        .pf-video-card {
          background: var(--bg-surface); border: 1px solid var(--border-subtle);
          border-radius: 20px; overflow: hidden; display: flex; flex-direction: column;
        }
        .pf-video-frame {
          position: relative; width: 100%; aspect-ratio: 16 / 9;
          background: var(--bg-void); display: flex; align-items: center; justify-content: center;
        }
        .pf-video-frame video {
          width: 100%; height: 100%; object-fit: contain; display: block;
        }
        .pf-video-card h3 {
          font-family: var(--font-heading); font-size: 1rem; font-weight: 700;
          color: var(--text-primary); padding: 1.1rem 1.25rem 1.25rem; margin: 0;
        }
        .pf-live-badge {
          position: absolute; top: 0.75rem; right: 0.75rem; z-index: 2;
          font-size: 0.625rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--accent-cyan); background: rgba(10,11,15,0.82);
          border: 1px solid rgba(34,211,238,0.45);
          padding: 0.28rem 0.55rem; border-radius: 9999px;
          font-family: var(--font-heading);
        }
        .pf-img-fade {
          position: absolute; bottom: 0; left: 0; right: 0; height: 32px;
          background: linear-gradient(transparent, var(--bg-surface)); pointer-events: none; z-index: 1;
          opacity: 0.65;
        }
        .pf-body { padding: 2rem 2.25rem 2.5rem; position: relative; z-index: 1; flex: 1; display: flex; flex-direction: column; }
        .pf-cat {
          font-size: 0.6875rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em;
          padding: 0.35rem 0.85rem; border-radius: 9999px; display: inline-flex; width: fit-content;
          margin-bottom: 1.25rem; font-family: var(--font-heading);
        }
        .pf-title {
          font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; color: var(--text-primary);
          margin-bottom: 1rem; line-height: 1.25;
        }
        .pf-desc { font-size: 0.9375rem; line-height: 1.7; color: var(--text-muted); flex: 1; }
        .pf-overlay {
          position: absolute; inset: 0; background: rgba(10,11,15,0.78);
          backdrop-filter: blur(3px); display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: opacity 0.3s; border-radius: 20px; z-index: 5;
        }
        .pf-card:hover .pf-overlay, .pf-card:focus-within .pf-overlay { opacity: 1; }
        .pf-overlay-btn {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.75rem 1.5rem; border-radius: 9999px;
          background: linear-gradient(135deg, #25D366, #128C7E);
          color: #fff; font-weight: 600; font-size: 0.8125rem; text-decoration: none;
          font-family: var(--font-heading);
          box-shadow: 0 8px 24px rgba(37,211,102,0.3);
          transform: translateY(8px); transition: transform 0.3s;
        }
        .pf-card:hover .pf-overlay-btn, .pf-card:focus-within .pf-overlay-btn { transform: translateY(0); }
        @media (prefers-reduced-motion: reduce) {
          .pf-overlay-btn, .pf-card:hover .pf-overlay-btn { transform: none; }
        }
        @media (max-width: 639px) {
          .pf-body { padding: 1.35rem 1.25rem 1.6rem; }
          .pf-title { font-size: 1.0625rem; }
          .pf-desc { font-size: 0.875rem; }
          .pf-filters-wrap { margin-bottom: 1.75rem; }
        }
      `}</style>

      <div className="container-xl relative z-10">
        <div
          ref={headerRef}
          className={`text-center sa ${headerVisible ? "in" : ""}`}
        >
          <span className="section-eyebrow">PORTAFOLIO</span>
          <h2 className="section-title">
            Lo que hemos <span className="gradient-text">construido</span>
          </h2>
          <p className="section-desc" style={{ marginBottom: "3.5rem" }}>
            Cada proyecto refleja nuestra dedicación a la excelencia — desde
            dashboards fiscales, fintech, fitness y juegos
            con identidad dominicana.
          </p>
        </div>

        <div className="pf-filters-wrap">
        <div className="pf-filters" role="tablist" aria-label="Filtrar portafolio">
          {CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              onClick={() => setFilter(cat)}
              className={`pf-filter-btn ${filter === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>
        </div>

        {showProjects && (
        <div className="pf-masonry">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : cardMotion.initial}
                animate={cardMotion.animate}
                exit={reduceMotion ? { opacity: 0 } : cardMotion.exit}
                transition={{ duration: reduceMotion ? 0.01 : 0.35, ease: [0.16, 1, 0.3, 1], delay: reduceMotion ? 0 : i * 0.04 }}
                className={`pf-card ${p.tall ? "tall" : ""}`}
              >
                <div className="pf-img-wrap">
                  <ProjectMedia
                    poster={p.img}
                    alt={p.title}
                    priority={i === 0 && filter === "Todos"}
                    fallbackSrc={p.fallbackSrc}
                  />
                  {p.live && <span className="pf-live-badge">Live</span>}
                  <div className="pf-img-fade" />
                </div>
                <div className="pf-body">
                  <span
                    className="pf-cat"
                    style={{
                      color: p.color,
                      background: `${p.color}15`,
                      border: `1px solid ${p.color}22`,
                    }}
                  >
                    {p.cat}
                  </span>
                  <h3 className="pf-title">
                    {p.href ? (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        {p.title}
                      </a>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <p className="pf-desc">{p.desc}</p>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        marginTop: "1rem",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        color: p.color,
                        textDecoration: "none",
                        fontFamily: "var(--font-heading)",
                      }}
                    >
                      Ver proyecto →
                    </a>
                  )}
                </div>
                <a
                  href={p.href || WA_PORTFOLIO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-overlay"
                  aria-label={p.href ? `Visitar ${p.title}` : `Consultar sobre ${p.title}`}
                >
                  <span className="pf-overlay-btn">
                    <svg
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {p.href ? (
                        <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3zM5 5h6V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-6h-2v6H5V5z" />
                      ) : (
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.61l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                      )}
                    </svg>
                    {p.href ? "Visitar sitio" : "Quiero algo similar"}
                  </span>
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        )}

        {showVideos && (
          <div className={`pf-videos${showProjects ? " with-projects" : ""}`} id="portafolio-videos">
            <div
              ref={videosRef}
              className={`text-center sa ${videosVisible ? "in" : ""}`}
              style={{ marginBottom: "2rem" }}
            >
              <span className="section-eyebrow">VIDEOS</span>
              <h2 className="section-title" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", marginBottom: "0.75rem" }}>
                Recorridos en <span className="gradient-text">video</span>
              </h2>
              <p className="section-desc" style={{ marginBottom: 0 }}>
                Demos reales, fuera de las cards — para que cada imagen se vea completa.
              </p>
            </div>
            <div className="pf-videos-grid">
              {SHOWREELS.map((v) => (
                <article key={v.id} className="pf-video-card">
                  <PortfolioVideo src={v.src} title={v.title} />
                  <h3>{v.title}</h3>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
