import { useState, useCallback } from "react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { SHOWREELS } from "../../data/showreels";
import VideoCard from "./VideoCard";

/**
 * Portfolio videos gallery — same container rhythm as site sections.
 * Spacing only: top border when stacked under project grid (Portfolio).
 */
export default function VideoGrid({ withProjects = false }) {
  const [headerRef, headerVisible] = useScrollAnimation();
  const [activeId, setActiveId] = useState(null);

  const onActivate = useCallback((id) => {
    setActiveId(id);
  }, []);

  return (
    <div
      className={`lcs-videos${withProjects ? " lcs-videos--stacked" : ""}`}
      id="portafolio-videos"
    >
      <style>{`
        .lcs-videos { margin-top: 0; }
        /* Cosido al grid de proyectos: misma escala de section rhythm, sin doble padding */
        .lcs-videos--stacked {
          margin-top: clamp(3rem, 6vw, 5rem);
          padding-top: clamp(2rem, 4vw, 3rem);
          border-top: 1px solid rgba(59, 130, 246, 0.22);
        }
        .lcs-videos-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .lcs-videos-grid { grid-template-columns: repeat(2, 1fr); gap: 1.75rem; }
        }
        @media (min-width: 1024px) {
          .lcs-videos-grid { grid-template-columns: repeat(3, 1fr); gap: 2rem; }
        }
        .lcs-video-card {
          background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--lcs-navy-800) 78%, transparent),
            color-mix(in srgb, var(--lcs-navy-950) 92%, transparent)
          );
          border: 1px solid rgba(59, 130, 246, 0.35);
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow:
            0 0 0 1px rgba(34, 211, 238, 0.06),
            0 18px 50px rgba(0, 0, 0, 0.4),
            0 0 26px rgba(59, 130, 246, 0.12);
          transition: border-color 0.35s, box-shadow 0.35s, transform 0.35s var(--ease-out-expo);
        }
        @media (hover: hover) and (pointer: fine) {
          .lcs-video-card:hover {
            border-color: rgba(34, 211, 238, 0.7);
            box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 36px rgba(34, 211, 238, 0.28);
            transform: translateY(-4px);
          }
        }
        .lcs-video-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          background: var(--lcs-navy-950);
          overflow: hidden;
        }
        .lcs-video-idle {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          padding: 0;
          border: 0;
          cursor: pointer;
          background: transparent;
          display: block;
        }
        .lcs-video-idle-link { color: inherit; text-decoration: none; }
        .lcs-video-idle:focus-visible {
          outline: 2px solid var(--accent-cyan, #22d3ee);
          outline-offset: -2px;
        }
        .lcs-video-poster-bg {
          position: absolute;
          inset: -12%;
          width: 124%;
          height: 124%;
          object-fit: cover;
          object-position: center;
          filter: blur(18px) saturate(1.05);
          transform: scale(1.08);
          opacity: 0.55;
          pointer-events: none;
        }
        .lcs-video-poster {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          background: transparent;
        }
        .lcs-video-scrim {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            180deg,
            rgba(6, 14, 30, 0.12) 0%,
            rgba(6, 14, 30, 0.5) 100%
          );
          pointer-events: none;
        }
        .lcs-video-play {
          position: absolute;
          top: 50%;
          left: 50%;
          z-index: 2;
          transform: translate(-50%, -50%);
          width: 3.5rem;
          height: 3.5rem;
          min-width: 44px;
          min-height: 44px;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          background: linear-gradient(135deg, rgba(59,130,246,0.95), rgba(34,197,94,0.9));
          box-shadow: 0 8px 28px rgba(0,0,0,0.45), 0 0 24px rgba(34,211,238,0.25);
          transition: transform 0.3s var(--ease-out-expo), box-shadow 0.3s;
          pointer-events: none;
        }
        .lcs-video-play svg { margin-left: 2px; }
        .lcs-video-external {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.15rem;
          border: 1px solid rgba(255,255,255,0.28);
          border-radius: 9999px;
          color: #fff;
          background: rgba(6, 14, 30, 0.78);
          font: 600 0.875rem var(--font-heading);
          white-space: nowrap;
          pointer-events: none;
          transition: background 0.3s, transform 0.3s var(--ease-out-expo);
          z-index: 2;
        }
        @media (hover: hover) and (pointer: fine) {
          .lcs-video-idle:hover .lcs-video-play {
            transform: translate(-50%, -50%) scale(1.08);
            box-shadow: 0 10px 32px rgba(0,0,0,0.5), 0 0 32px rgba(34,211,238,0.35);
          }
          .lcs-video-idle-link:hover .lcs-video-external {
            transform: translate(-50%, -50%) scale(1.05);
            background: rgba(6, 14, 30, 0.92);
          }
        }
        .lcs-video-chip {
          position: absolute;
          top: 0.75rem;
          left: 0.75rem;
          z-index: 2;
          font-size: 0.625rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-primary);
          background: rgba(6, 14, 30, 0.85);
          border: 1px solid rgba(59, 130, 246, 0.35);
          padding: 0.28rem 0.55rem;
          border-radius: 9999px;
          font-family: var(--font-heading);
        }
        .lcs-video-el {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          background: var(--lcs-navy-950);
        }
        .lcs-video-title {
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          padding: 1.1rem 1.25rem 1.25rem;
          margin: 0;
          line-height: 1.35;
        }
        @media (prefers-reduced-motion: reduce) {
          .lcs-video-card, .lcs-video-card:hover, .lcs-video-idle:hover .lcs-video-play,
          .lcs-video-idle-link:hover .lcs-video-external {
            transform: none;
            transition: none;
          }
        }
        @media (max-width: 639px) {
          .lcs-video-title { font-size: 0.9375rem; padding: 1rem 1.1rem 1.15rem; }
          .lcs-video-play { width: 3rem; height: 3rem; }
        }
      `}</style>

      <div
        ref={headerRef}
        className={`text-center sa ${headerVisible ? "in" : ""}`}
        style={{ marginBottom: "2rem" }}
      >
        <span className="section-eyebrow">VIDEOS</span>
        <h2
          className="section-title"
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            marginBottom: "0.75rem",
          }}
        >
          Proyectos en <span className="gradient-text">acción</span>
        </h2>
        <p className="section-desc" style={{ marginBottom: 0 }}>
          Explora Facilito en vivo y reproduce los recorridos disponibles.
        </p>
      </div>

      <div className="lcs-videos-grid" role="list">
        {SHOWREELS.map((v, i) => (
          <div key={v.id} role="listitem">
            <VideoCard
              id={v.id}
              src={v.src}
              href={v.href}
              poster={v.poster}
              title={v.title}
              label={v.label}
              index={i}
              isActive={activeId === v.id}
              onActivate={onActivate}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
