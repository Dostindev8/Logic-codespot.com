import { motion, useReducedMotion } from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { LINKEDIN_URL, WHATSAPP_HELLO } from "../../config/constants";
import { FOUNDER } from "../../config/site";
import FounderCard from "./FounderCard";

const FOUNDER_STATS = [
  { num: "2+", label: "Años fundando" },
  { num: "20+", label: "Clientes activos" },
  { num: "20K+", label: "Facturas emitidas" },
];

export default function CEOSection() {
  const [leftRef, leftVisible] = useScrollAnimation();
  const [rightRef, rightVisible] = useScrollAnimation({ threshold: 0.1 });
  const reduceMotion = useReducedMotion();

  return (
    <>
      <style>{`
        .ceo-section {
          padding-top: clamp(100px, 12vw, 160px);
          padding-bottom: clamp(100px, 12vw, 160px);
          position: relative;
          overflow: hidden;
          background: #060e1e;
        }
        .ceo-photo-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .ceo-photo-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          display: block;
          /* No blur/filter — keep desk scene sharp */
          filter: none;
          transform: none;
        }
        .ceo-photo-scrim {
          position: absolute;
          inset: 0;
          /* Light readable scrim only — background stays nítido */
          background:
            linear-gradient(105deg, rgba(6,14,30,0.72) 0%, rgba(6,14,30,0.45) 40%, rgba(6,14,30,0.38) 70%, rgba(6,14,30,0.55) 100%),
            linear-gradient(180deg, rgba(6,14,30,0.28) 0%, transparent 30%, transparent 70%, rgba(6,14,30,0.42) 100%);
        }
        .ceo-inner {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.5rem;
          align-items: center;
        }
        @media (min-width: 1024px) {
          .ceo-inner { grid-template-columns: minmax(0, 1fr) minmax(22rem, 36rem); gap: 3rem; }
        }
        .ceo-left { order: 2; }
        .ceo-right {
          order: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
          width: 100%;
        }
        @media (max-width: 767px) {
          .ceo-section .container-xl { padding-left: 16px; padding-right: max(5rem, calc(env(safe-area-inset-right, 0px) + 4.5rem)); }
        }
        @media (min-width: 1024px) {
          .ceo-left { order: 1; }
          .ceo-right { order: 2; }
        }
        .ceo-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(6,14,30,0.55);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 9999px;
          padding: 0.4rem 1rem;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 1.25rem;
          backdrop-filter: blur(8px);
        }
        .ceo-tag-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #7ed957;
          box-shadow: 0 0 8px rgba(126,217,87,0.9);
        }
        .ceo-h2 {
          font-size: clamp(2.1rem, 4.2vw, 3.25rem);
          font-family: var(--font-heading);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.05;
          color: #fff;
          margin-bottom: 1.25rem;
        }
        .ceo-bio {
          font-size: clamp(0.95rem, 1.5vw, 1.05rem);
          line-height: 1.75;
          color: rgba(255,255,255,0.88);
          max-width: 48ch;
          margin-bottom: 2.25rem;
          text-shadow: 0 1px 12px rgba(0,0,0,0.35);
        }
        .ceo-cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
          margin-bottom: 2.75rem;
        }
        .ceo-cta-row .btn-green {
          box-shadow: 0 0 28px rgba(126,217,87,0.35), 0 8px 24px rgba(0,0,0,0.25);
        }
        .ceo-cta-row .btn-secondary {
          background: rgba(6,14,30,0.55);
          border-color: rgba(255,255,255,0.35);
          backdrop-filter: blur(8px);
        }
        .ceo-cta-row .btn-green,
        .ceo-cta-row .btn-secondary {
          transition: transform 0.25s cubic-bezier(0.16,1,0.3,1), box-shadow 0.25s;
        }
        .ceo-cta-row .btn-green:hover,
        .ceo-cta-row .btn-secondary:hover {
          transform: scale(1.02);
        }
        .ceo-cta-row .btn-green:focus-visible,
        .ceo-cta-row .btn-secondary:focus-visible {
          outline: 2px solid #7ed957;
          outline-offset: 3px;
        }
        .ceo-metric-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0;
          max-width: 420px;
        }
        .ceo-metric {
          text-align: left;
          padding: 0 1rem;
          border-left: 1px solid rgba(255,255,255,0.18);
        }
        .ceo-metric:first-child {
          padding-left: 0;
          border-left: none;
        }
        .ceo-metric-num {
          font-size: clamp(1.5rem, 2.5vw, 1.85rem);
          font-weight: 800;
          font-family: var(--font-heading);
          color: #4fb3e8;
          text-shadow: 0 0 18px rgba(79,179,232,0.45);
          line-height: 1.1;
        }
        .ceo-metric-label {
          font-size: 0.58rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.7);
          margin-top: 0.3rem;
        }
        @media (max-width: 479px) {
          .ceo-cta-row { flex-direction: column; }
          .ceo-cta-row .btn-green,
          .ceo-cta-row .btn-secondary { width: 100%; justify-content: center; }
          .ceo-metric { padding: 0 0.65rem; }
          .ceo-metric-num { font-size: 1.35rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ceo-cta-row .btn-green:hover,
          .ceo-cta-row .btn-secondary:hover { transform: none; }
        }
      `}</style>

      <section id="contacto" className="ceo-section" aria-label="CEO y Fundador">
        <div className="ceo-photo-bg" aria-hidden="true">
          <img
            src={FOUNDER.background}
            alt=""
            width={1920}
            height={1080}
            loading="lazy"
            decoding="async"
          />
          <div className="ceo-photo-scrim" />
        </div>

        <div className="container-xl relative z-10">
          <div className="ceo-inner">
            <motion.div
              ref={leftRef}
              className={`ceo-left sa ${leftVisible ? "in" : ""}`}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="ceo-tag">
                <span className="ceo-tag-dot" aria-hidden="true" />
                CEO &amp; FOUNDER
              </div>

              <p className="ceo-h2">
                Dostin{" "}
                <span className="gradient-text">Santana</span>
              </p>

              <p className="ceo-bio">
                Hola, soy Dostin, tengo 25 años, desarrollador fullstack con
                experiencia en MERN Stack JS, C#/.NET, herramientas de
                inteligencia artificial y productos SaaS.
                <br />
                <br />
                Fundé Logic Code Spot con la misión de transformar negocios
                dominicanos con tecnología de primer nivel, accesible y
                escalable.
              </p>

              <div className="ceo-cta-row">
                <a
                  href={WHATSAPP_HELLO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green"
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.61l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                  </svg>
                  Hablar ahora
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  aria-label="LinkedIn de Dostin Santana"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
              </div>

              <div className="ceo-metric-row" role="list" aria-label="Métricas">
                {FOUNDER_STATS.map(({ num, label }) => (
                  <div key={label} className="ceo-metric" role="listitem">
                    <p className="ceo-metric-num">{num}</p>
                    <p className="ceo-metric-label">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              ref={rightRef}
              className={`ceo-right sa ${rightVisible ? "in" : ""}`}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <FounderCard />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
