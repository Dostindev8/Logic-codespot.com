import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { LINKEDIN_URL, WHATSAPP_HELLO } from "../../config/constants";
import SectionBackdrop from "../ui/SectionBackdrop";
import BrandGlowBackground from "../ui/BrandGlowBackground";

// Founder metrics — static until a live source exists
const FOUNDER_STATS = [
  { num: "2+", label: "Años fundando" },
  { num: "20+", label: "Clientes activos" },
  { num: "20K+", label: "Facturas emitidas" },
];

const SKILLS = [
  "React",
  "Node.js",
  "C# / .NET",
  "MongoDB",
  "TypeScript",
  "IA Tools",
];

const PROJECTIONS = [
  {
    icon: "🚀",
    label: "FactP SaaS",
    desc: "Facturación fiscal inteligente para RD",
  },
  {
    icon: "🤖",
    label: "IA Integrada",
    desc: "Automatización con modelos de lenguaje",
  },
  {
    icon: "🌎",
    label: "Expansión Latam",
    desc: "Soluciones para toda la región",
  },
];

/* ─── Holographic card ──────────────────────────────────────────────── */
function HoloCard() {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const [photoErr, setPhotoErr] = useState(false);

  /* ── 3D tilt (mouse + touch) ── */
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const applyTilt = (x, y, rect) => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const nx = (x - rect.left) / rect.width;
        const ny = (y - rect.top) / rect.height;
        card.style.transform = `perspective(900px) rotateX(${(ny - 0.5) * -18}deg) rotateY(${(nx - 0.5) * 18}deg) scale3d(1.025,1.025,1.025)`;
        card.style.setProperty("--mx", `${nx * 100}%`);
        card.style.setProperty("--my", `${ny * 100}%`);
      });
    };
    const resetTilt = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      card.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
    };

    const onMove = (e) =>
      applyTilt(e.clientX, e.clientY, card.getBoundingClientRect());
    const onTouch = (e) => {
      const t = e.touches[0];
      applyTilt(t.clientX, t.clientY, card.getBoundingClientRect());
    };

    card.addEventListener("mousemove", onMove, { passive: true });
    card.addEventListener("mouseleave", resetTilt);
    card.addEventListener("touchmove", onTouch, { passive: true });
    card.addEventListener("touchend", resetTilt);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", resetTilt);
      card.removeEventListener("touchmove", onTouch);
      card.removeEventListener("touchend", resetTilt);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <style>{`
        /* ══ Card shell ════════════════════════════════════════ */
        .holo-card-wrap {
          perspective: 900px;
          width: 100%;
          max-width: 320px;
          margin: 0 auto;
        }
        .holo-card {
          position: relative;
          width: 100%;
          border-radius: 24px;
          background: linear-gradient(150deg,#081430 0%,#0a1840 40%,#060e1e 70%,#0a1530 100%);
          border: 1px solid rgba(255,255,255,0.10);
          overflow: hidden;
          will-change: transform;
          transition: box-shadow .35s ease, transform .45s cubic-bezier(.16,1,.3,1);
          box-shadow: 0 40px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(30,64,175,0.10);
          cursor: default;
          --mx: 50%; --my: 50%;
        }
        .holo-card:hover {
          box-shadow: 0 55px 110px rgba(0,0,0,0.65), 0 0 0 1px rgba(34,197,94,0.20), 0 0 70px rgba(30,64,175,0.12);
        }

        /* ══ Shimmer ══════════════════════════════════════════ */
        .holo-shimmer {
          position:absolute; inset:0; border-radius:inherit; pointer-events:none;
          background: linear-gradient(
            105deg,
            transparent 25%,
            rgba(255,100,100,0.15) 35%,
            rgba(255,230,80,0.15) 44%,
            rgba(100,255,180,0.15) 53%,
            rgba(100,160,255,0.15) 62%,
            rgba(180,100,255,0.13) 70%,
            transparent 80%
          );
          background-size: 300% 300%;
          mix-blend-mode: screen;
          animation: holo-drift 4s ease infinite;
          opacity:.4; transition:opacity .3s;
        }
        .holo-card:hover .holo-shimmer { opacity:.9; }
        @keyframes holo-drift {
          0%,100% { background-position: 0% 50%; }
          50%      { background-position: 100% 50%; }
        }

        /* ══ Mouse glow ═══════════════════════════════════════ */
        .holo-glow {
          position:absolute; inset:0; border-radius:inherit; pointer-events:none;
          background: radial-gradient(circle at var(--mx) var(--my), rgba(30,64,175,0.25) 0%, transparent 60%);
          opacity:0; transition:opacity .3s; mix-blend-mode:screen;
        }
        .holo-card:hover .holo-glow { opacity:1; }

        /* ══ Top stripe ═══════════════════════════════════════ */
        .holo-stripe {
          position:absolute; top:0; left:0; right:0; height:3px; border-radius:24px 24px 0 0;
          background: linear-gradient(90deg,#3b82f6,#22c55e,#60a5fa,#3b82f6);
          background-size:200% 100%;
          animation: stripe-slide 3s linear infinite;
          pointer-events:none;
        }
        @keyframes stripe-slide { from{background-position:0%} to{background-position:200%} }

        /* ══ Inner layout ═════════════════════════════════════ */
        .holo-inner {
          position:relative; z-index:2;
          display:flex; flex-direction:column; align-items:center;
          padding: 1.625rem 1.375rem 1.375rem;
          text-align:center;
        }

        /* ══ Avatar ═══════════════════════════════════════════ */
        .holo-avatar-wrap {
          position:relative;
          width:88px; height:88px;
          margin-bottom:1rem;
          flex-shrink:0;
        }
        .holo-avatar {
          width:88px; height:88px; border-radius:50%;
          background:linear-gradient(135deg,#1e40af 0%,#3b82f6 45%,#22c55e 100%);
          display:flex; align-items:center; justify-content:center;
          font-size:1.75rem; font-weight:800; color:#fff;
          box-shadow:0 0 0 3px rgba(30,64,175,0.30), 0 14px 36px rgba(0,0,0,0.4);
          overflow:hidden; position:relative;
          user-select:none;
          transition: transform .2s ease, box-shadow .2s ease;
        }
        .holo-avatar-wrap:hover .holo-avatar {
          transform:scale(1.06);
          box-shadow:0 0 0 3px rgba(34,197,94,0.40), 0 18px 44px rgba(0,0,0,0.5);
        }
        .holo-avatar img {
          width:100%; height:100%;
          object-fit:cover; object-position:center top;
          border-radius:50%; display:block;
          pointer-events:none;
        }

        /* ══ Text / info ══════════════════════════════════════ */
        .holo-name  {
          font-size:1.25rem; font-weight:800; color:#fff;
          font-family:var(--font-heading);
          letter-spacing:-.02em; margin-bottom:.2rem;
        }
        .holo-title {
          font-size:.6875rem; font-weight:600; letter-spacing:.12em;
          font-family:var(--font-heading);
          text-transform:uppercase; color:rgba(167,139,250,.85);
          margin-bottom:.2rem;
        }
        .holo-age {
          font-size:.625rem; color:rgba(255,255,255,.35);
          margin-bottom:.875rem;
        }
        .holo-divider {
          width:100%; height:1px;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,.09),transparent);
          margin-bottom:.75rem;
        }
        .holo-skills {
          display:flex; flex-wrap:wrap; justify-content:center;
          gap:.35rem; margin-bottom:.75rem;
        }
        .holo-skill {
          font-size:.625rem; font-weight:700; letter-spacing:.06em;
          font-family:var(--font-heading);
          padding:.25rem .6rem; border-radius:9999px;
          background:rgba(30,64,175,.15); color:#93c5fd;
          border:1px solid rgba(59,130,246,.22);
        }
        .holo-projs { display:flex; flex-direction:column; gap:.35rem; width:100%; }
        .holo-proj  {
          display:flex; align-items:center; gap:.5rem;
          background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.055);
          border-radius:9px; padding:.4rem .7rem; text-align:left;
        }
        .holo-proj-icon  { font-size:.8rem; flex-shrink:0; }
        .holo-proj-label { font-size:.6875rem; font-weight:700; color:#fff; font-family:var(--font-heading); }
        .holo-proj-desc  { font-size:.5875rem; color:rgba(255,255,255,.38); line-height:1.3; }
        .holo-id {
          font-size:.5rem; letter-spacing:.22em; color:rgba(255,255,255,.14);
          font-family:'Courier New',monospace; margin-top:.875rem;
        }

        /* ══ Responsive ═══════════════════════════════════════ */
        @media (max-width:479px) {
          .holo-card-wrap          { max-width:290px; }
          .holo-inner              { padding:1.375rem 1.125rem 1.125rem; }
          .holo-avatar-wrap,
          .holo-avatar             { width:76px; height:76px; }
          .holo-avatar             { font-size:1.5rem; }
          .holo-name               { font-size:1.0625rem; }
        }
        @media (max-width:360px) {
          .holo-card-wrap { max-width:100%; }
        }
      `}</style>

      <div className="holo-card-wrap">
        <div
          ref={cardRef}
          className="holo-card"
          role="region"
          aria-label="Tarjeta CEO — Dostin Santana"
        >
          <div className="holo-stripe" aria-hidden="true" />
          <div className="holo-shimmer" aria-hidden="true" />
          <div className="holo-glow" aria-hidden="true" />
          {/* LCS Logo watermark — top-right corner */}
          <img
            src="/LCS.png"
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute', top: 10, right: 12, width: 44, height: 44,
              objectFit: 'contain', opacity: 0.18, pointerEvents: 'none',
              filter: 'grayscale(0.2) contrast(1.1)',
              imageRendering: '-webkit-optimize-contrast',
            }}
          />

          <div className="holo-inner">
            {/* ── Avatar ── */}
            <div className="holo-avatar-wrap">
              <div className="holo-avatar">
                {!photoErr ? (
                  <img
                    src="/dostin.jpeg"
                    alt="Dostin Santana — CEO & Founder"
                    onError={() => setPhotoErr(true)}
                    draggable={false}
                  />
                ) : (
                  <span aria-hidden="true">DS</span>
                )}
              </div>
            </div>

            {/* ── Info ── */}
            <p className="holo-name">Dostin Santana</p>
            <p className="holo-title">Fullstack Developer &amp; Founder</p>
            <p className="holo-age">25 años · República Dominicana</p>

            <div className="holo-divider" aria-hidden="true" />

            <div className="holo-skills" aria-label="Habilidades clave">
              {SKILLS.map((s) => (
                <span key={s} className="holo-skill">
                  {s}
                </span>
              ))}
            </div>

            <div className="holo-divider" aria-hidden="true" />

            <div className="holo-projs" aria-label="Proyecciones">
              {PROJECTIONS.map((p) => (
                <div key={p.label} className="holo-proj">
                  <span className="holo-proj-icon" aria-hidden="true">
                    {p.icon}
                  </span>
                  <div>
                    <p className="holo-proj-label">{p.label}</p>
                    <p className="holo-proj-desc">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="holo-id" aria-hidden="true">
              LCS · 2024 · FOUNDER · RD
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── CEO Section ────────────────────────────────────────────────────── */
export default function CEOSection() {
  const [leftRef, leftVisible] = useScrollAnimation();
  const [rightRef, rightVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <>
      <style>{`
        .ceo-section {
          padding-top: clamp(100px,12vw,160px);
          padding-bottom: clamp(100px,12vw,160px);
          position: relative; overflow: hidden;
        }

        /* Animated background orbs */
        .ceo-orb-a {
          position:absolute; pointer-events:none; border-radius:50%;
          top:-25%; left:50%;
          width:min(900px,120vw); height:min(600px,80vw);
          background:radial-gradient(ellipse,rgba(30,64,175,0.18) 0%,rgba(59,130,246,0.07) 40%,transparent 70%);
          filter:blur(60px);
          animation: orb-pulse-a 7s ease-in-out infinite;
          transform-origin: center;
        }
        @keyframes orb-pulse-a {
          0%,100% { opacity:.55; transform:translateX(-50%); }
          50%      { opacity:.9;  transform:translateX(-50%); }
        }
        .ceo-orb-b {
          position:absolute; pointer-events:none; border-radius:50%;
          bottom:-15%; left:10%;
          width:min(500px,70vw); height:min(400px,55vw);
          background:radial-gradient(ellipse,rgba(34,197,94,0.09) 0%,transparent 65%);
          filter:blur(50px);
          animation: orb-pulse-b 9s ease-in-out 1s infinite;
        }
        @keyframes orb-pulse-b {
          0%,100% { opacity:.5; }
          50%      { opacity:1;  }
        }
        .ceo-orb-c {
          position:absolute; pointer-events:none; border-radius:50%;
          top:40%; right:-10%;
          width:min(400px,60vw); height:min(350px,50vw);
          background:radial-gradient(ellipse,rgba(30,64,175,0.08) 0%,transparent 65%);
          filter:blur(55px);
          animation: orb-pulse-b 11s ease-in-out 3s infinite;
        }

        /* Dot grid */
        .ceo-dots {
          position:absolute; inset:0; pointer-events:none;
          background-image:radial-gradient(rgba(255,255,255,0.028) 1px,transparent 1px);
          background-size:44px 44px;
          mask-image:radial-gradient(ellipse 75% 55% at 50% 50%,black 40%,transparent 100%);
          -webkit-mask-image:radial-gradient(ellipse 75% 55% at 50% 50%,black 40%,transparent 100%);
          animation: dots-fade 8s ease-in-out infinite;
        }
        @keyframes dots-fade {
          0%,100% { opacity:.7; }
          50%      { opacity:1;  }
        }

        /* Layout */
        .ceo-inner {
          display:grid; grid-template-columns:1fr; gap:4rem; align-items:center;
        }
        @media (min-width:900px) {
          .ceo-inner { grid-template-columns:1fr 1fr; gap:6rem; }
        }
        /* Mobile: content first, card after (3DS) */
        .ceo-left  { order:1; }
        .ceo-right { order:2; display:flex; align-items:center; justify-content:center; }
        @media (min-width:900px) {
          .ceo-left  { order:unset; }
          .ceo-right { order:unset; }
        }
        .ceo-section {
          background: #060e1e;
        }
        /* TODO(3DS): reemplazar por foto real del founder desk cuando esté disponible */
        .ceo-desk-overlay {
          position: absolute; inset: 0; pointer-events: none; z-index: 0;
          background:
            linear-gradient(165deg, rgba(6,14,30,0.72) 0%, rgba(6,14,30,0.58) 45%, rgba(6,14,30,0.78) 100%),
            radial-gradient(ellipse 70% 50% at 80% 20%, rgba(79,179,232,0.12), transparent 55%),
            radial-gradient(ellipse 50% 40% at 15% 80%, rgba(126,217,87,0.08), transparent 50%);
        }
        .btn-green, .btn-secondary {
          transition: transform 0.25s var(--ease-out-expo, cubic-bezier(0.16,1,0.3,1)), box-shadow 0.25s;
        }
        .btn-green:hover, .btn-secondary:hover {
          transform: scale(1.02);
        }
        .btn-green:focus-visible, .btn-secondary:focus-visible {
          outline: 2px solid #7ed957;
          outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          .btn-green:hover, .btn-secondary:hover { transform: none; }
          .ceo-orb-a, .ceo-orb-b, .ceo-orb-c, .ceo-dots, .holo-shimmer, .holo-stripe { animation: none !important; }
        }

        /* Typo */
        .ceo-tag {
          display:inline-flex; align-items:center; gap:.5rem;
          background:rgba(30,64,175,.12); border:1px solid rgba(59,130,246,.25);
          border-radius:9999px; padding:.35rem 1rem;
          font-size:.75rem; font-weight:600; letter-spacing:.1em;
          text-transform:uppercase; color:#93c5fd; margin-bottom:1.375rem;
        }
        .ceo-tag-dot {
          width:6px; height:6px; border-radius:50%;
          background:#22c55e; box-shadow:0 0 6px rgba(34,197,94,.8);
          animation:pulse-dot 2s ease-in-out infinite;
        }
        @keyframes pulse-dot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.7)}}
        .ceo-h2 {
          font-size:clamp(2rem,4vw,3.125rem);
          font-family:var(--font-heading);
          font-weight:800; letter-spacing:-.03em; line-height:1.08;
          color:#fff; margin-bottom:1.25rem; margin-top:.5rem;
        }
        .ceo-bio {
          font-size:1.0rem; line-height:1.8;
          color:var(--text-muted); max-width:48ch; margin-bottom:3.25rem;
        }
        .ceo-cta-row {
          display:flex; flex-wrap:wrap; gap:.75rem; margin-bottom:3.75rem;
        }
        .ceo-metric-row {
          display:grid; grid-template-columns:repeat(3,1fr); gap:1rem;
          padding-top:2.5rem; border-top:1px solid rgba(255,255,255,.06);
        }
        .ceo-metric { text-align:center; }
        .ceo-metric-num {
          font-size:1.4rem; font-weight:800;
          background:linear-gradient(135deg,#3b82f6,#22c55e);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
        }
        .ceo-metric-label {
          font-size:.6rem; font-weight:600; letter-spacing:.08em;
          text-transform:uppercase; color:rgba(255,255,255,.36); margin-top:.2rem;
        }
        @media (max-width:479px) {
          .ceo-bio       { font-size:.9375rem; }
          .ceo-cta-row   { flex-direction:column; }
          .ceo-metric-row{ gap:.5rem; }
          .ceo-metric-num{ font-size:1.2rem; }
        }
      `}</style>

      <section
        id="contacto"
        className="ceo-section"
        aria-label="CEO y Fundador"
      >
        <SectionBackdrop variant="founder" />
        <BrandGlowBackground variant="stats" intensity={0.28} showRing={false} showFloor />
        <div className="ceo-desk-overlay" aria-hidden="true" />
        <div className="ceo-orb-a" aria-hidden="true" />
        <div className="ceo-orb-b" aria-hidden="true" />
        <div className="ceo-orb-c" aria-hidden="true" />
        <div className="ceo-dots" aria-hidden="true" />

        <div className="container-xl relative z-10">
          <div className="ceo-inner">
            {/* ── Left: Bio ── */}
            <motion.div
              ref={leftRef}
              className={`ceo-left sa ${leftVisible ? "in" : ""}`}
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="ceo-tag">
                <span className="ceo-tag-dot" aria-hidden="true" />
                CEO &amp; FOUNDER
              </div>

              <h2 className="ceo-h2">
                Dostin{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg,#3b82f6,#22c55e)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Santana
                </span>
              </h2>

              <p className="ceo-bio">
                Hola, soy Dostin, tengo 25 años, desarrollador fullstack con
                experiencia en MERN Stack JS, C#/.NET, herramientas de
                inteligencia artificial y productos SaaS. <br /> <br /> Fundé
                Logic Code Spot con la misión de transformar negocios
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
                  <svg
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    style={{ flexShrink: 0 }}
                  >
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
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    style={{ flexShrink: 0 }}
                  >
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

            {/* ── Right: Holographic card ── */}
            <motion.div
              ref={rightRef}
              className={`ceo-right sa ${rightVisible ? "in" : ""}`}
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <HoloCard />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
