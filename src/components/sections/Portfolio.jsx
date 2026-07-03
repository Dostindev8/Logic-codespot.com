import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { WHATSAPP_HELLO } from "../../config/constants";
import SectionBackdrop from "../ui/SectionBackdrop";

const WA_PORTFOLIO = WHATSAPP_HELLO.replace(
  encodeURIComponent("Hola 👋 me interesa información sobre sus servicios"),
  encodeURIComponent(
    "Hola 👋 vi su portafolio y me gustaría algo similar para mi negocio.",
  ),
);

const projects = [
  {
    img: "/newFactP.jpeg",
    cat: "Sistemas",
    title: "FactP - Facturación Online",
    desc: "Sistema en la nube 100% automatizado, cumple con los requisitos de la DGII. Escaneo de productos, nómina, inventario y más.",
    color: "#3b82f6",
    tall: true,
  },
  {
    img: "/Vendelette.jpeg",
    cat: "Sistemas",
    title: "Vendelette - E-commerce",
    desc: "Tu negocio en línea en minutos. Plataforma de tiendas virtuales con integración nativa a WhatsApp y pagos seguros.",
    color: "#ef4444",
    tall: true,
    href: "https://vendelette.vercel.app/",
  },
  {
    img: "/Cobranza.jpeg",
    cat: "Sistemas",
    title: "Cobranza App",
    desc: "Convierte la cobranza en resultados. Segmentación inteligente, seguimiento multicanal y recuperación automatizada 24/7.",
    color: "#10b981",
    tall: true,
  },
  {
    img: "/img/dashboard.png",
    cat: "Dashboard",
    title: "Panel de Control Inteligente",
    desc: "Visualiza métricas, ventas y tendencias en tiempo real con un panel elegante y funcional.",
    color: "#3b82f6",
    tall: true,
  },
  {
    img: "/image1.jpeg",
    cat: "Reportes DGII",
    title: "Reportes DGII Automatizados",
    desc: "Generación automática de reportes 606, 607 y 608 conforme a la DGII en segundos.",
    color: "#06b6d4",
    tall: false,
  },
  {
    img: "/image4.jpeg",
    cat: "Móvil",
    title: "Gestión desde Cualquier Lugar",
    desc: "Cotiza, factura y gestiona tu negocio desde tu dispositivo móvil, 24/7.",
    color: "#38bdf8",
    tall: false,
  },
];

const CATS = ["Todos", ...new Set(projects.map((p) => p.cat))];

export default function Portfolio() {
  const [headerRef, headerVisible] = useScrollAnimation();
  const [filter, setFilter] = useState("Todos");

  const filtered = useMemo(
    () =>
      filter === "Todos" ? projects : projects.filter((p) => p.cat === filter),
    [filter],
  );

  return (
    <section
      id="portafolio"
      className="section-spacing"
      style={{
        position: "relative",
        overflow: "hidden",
      }}
    >
      <SectionBackdrop variant="portfolio" />
      <style>{`
        .pf-filters {
          display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem;
          margin-bottom: 5rem;
        }
        .pf-filter-btn {
          padding: 0.45rem 1.2rem; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.1);
          background: transparent; color: rgba(255,255,255,0.5); font-size: 0.8125rem; font-weight: 600;
          cursor: pointer; font-family: var(--font-heading); transition: all 0.25s;
        }
        .pf-filter-btn:hover { color: #fff; border-color: rgba(255,255,255,0.2); }
        .pf-filter-btn.active {
          background: linear-gradient(135deg, rgba(59,130,246,0.2), rgba(16,185,129,0.1));
          border-color: rgba(59,130,246,0.4); color: #fff;
        }
        .pf-masonry {
          display: grid; grid-template-columns: 1fr; gap: 2rem;
        }
        @media (min-width: 640px) { .pf-masonry { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .pf-masonry { grid-template-columns: repeat(3, 1fr); } }
        .pf-card {
          position: relative; border-radius: 20px; overflow: hidden;
          background: #0e1235; border: 1px solid rgba(255,255,255,0.07);
          transition: transform 0.35s var(--ease-out-expo), box-shadow 0.35s, border-color 0.35s;
          text-decoration: none; color: inherit; display: flex; flex-direction: column;
        }
        .pf-card:hover {
          transform: translateY(-6px);
          border-color: rgba(59,130,246,0.35);
          box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(59,130,246,0.1);
        }
        .pf-img-wrap {
          position: relative; width: 100%;
          min-height: clamp(220px, 42vw, 320px);
          height: clamp(260px, 48vw, 440px);
          display: flex; align-items: center; justify-content: center;
          overflow: hidden; flex-shrink: 0;
          background: linear-gradient(180deg, #0a1028 0%, #0e1235 100%);
          padding: 0.75rem;
        }
        .pf-card.tall .pf-img-wrap {
          height: clamp(280px, 52vw, 440px);
        }
        .pf-img-wrap img {
          width: 100%; height: 100%;
          object-fit: contain; object-position: center;
          display: block; transition: transform 0.5s var(--ease-out-expo);
          background: transparent;
        }
        .pf-card:hover .pf-img-wrap img { transform: scale(1.03); }
        .pf-img-fade {
          position: absolute; bottom: 0; left: 0; right: 0; height: 32px;
          background: linear-gradient(transparent, #0e1235); pointer-events: none; z-index: 1;
          opacity: 0.65;
        }
        .pf-body { padding: 2rem 2.25rem 2.5rem; position: relative; z-index: 1; flex: 1; display: flex; flex-direction: column; }
        .pf-cat {
          font-size: 0.6875rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em;
          padding: 0.35rem 0.85rem; border-radius: 9999px; display: inline-flex; width: fit-content;
          margin-bottom: 1.25rem; font-family: var(--font-heading);
        }
        .pf-title {
          font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; color: #fff;
          margin-bottom: 1rem; line-height: 1.25;
        }
        .pf-desc { font-size: 0.9375rem; line-height: 1.7; color: var(--text-muted); flex: 1; }
        .pf-overlay {
          position: absolute; inset: 0; background: rgba(10,12,35,0.75);
          backdrop-filter: blur(3px); display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: opacity 0.3s; border-radius: 20px; z-index: 5;
        }
        .pf-card:hover .pf-overlay { opacity: 1; }
        .pf-overlay-btn {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.75rem 1.5rem; border-radius: 9999px;
          background: linear-gradient(135deg, #25D366, #128C7E);
          color: #fff; font-weight: 600; font-size: 0.8125rem; text-decoration: none;
          font-family: var(--font-heading);
          box-shadow: 0 8px 24px rgba(37,211,102,0.3);
          transform: translateY(8px); transition: transform 0.3s;
        }
        .pf-card:hover .pf-overlay-btn { transform: translateY(0); }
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
            dashboards fiscales hasta páginas web y sistemas de software
            personalizados.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="pf-filters">
          {CATS.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`pf-filter-btn ${filter === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="pf-masonry">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={`pf-card ${p.tall ? "tall" : ""}`}
              >
                <div className="pf-img-wrap">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    width={480}
                    height={300}
                    onError={(e) => {
                      const el = e.currentTarget
                      if (!el.dataset.fallback && p.img.includes('Vendelette')) {
                        el.dataset.fallback = '1'
                        el.src = '/VendoraRD.jpeg'
                      }
                    }}
                  />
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
                        style={{ color: 'inherit', textDecoration: 'none' }}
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
                        marginTop: '1rem',
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        color: p.color,
                        textDecoration: 'none',
                        fontFamily: 'var(--font-heading)',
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
                    {p.href ? 'Visitar sitio' : 'Quiero algo similar'}
                  </span>
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
