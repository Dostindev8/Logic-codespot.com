export default function PodiumStage({ children, tone = 'blue', className = '', label }) {
  return (
    <div
      className={`podium-stage podium-stage--${tone} ${className}`.trim()}
      role={label ? 'group' : undefined}
      aria-label={label}
    >
      <div className="podium-stage__stripes" aria-hidden="true" />
      <div className="podium-stage__gold" aria-hidden="true" />
      <div className="podium-stage__table" aria-hidden="true" />
      <div className="podium-stage__body">{children}</div>
      <div className="podium-stage__discs" aria-hidden="true">
        <span className="podium-stage__disc podium-stage__disc--top" />
        <span className="podium-stage__disc podium-stage__disc--base" />
      </div>

      <style>{`
        .podium-stage {
          position: relative;
          isolation: isolate;
          display: grid;
          justify-items: center;
          width: 100%;
          min-width: 0;
          padding: 1.5rem 0.75rem 0;
          overflow: hidden;
          border-radius: 1.75rem;
          background:
            radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--stage-blue) 28%, transparent), transparent 58%),
            linear-gradient(180deg, var(--stage-bg-from) 0%, var(--stage-bg-to) 100%);
        }
        .podium-stage.founder-stage__podium {
          overflow: visible;
          background:
            radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--stage-blue) 28%, transparent), transparent 58%),
            linear-gradient(180deg, var(--stage-bg-from) 0%, var(--stage-bg-to) 100%);
        }
        .podium-stage__stripes,
        .podium-stage__gold,
        .podium-stage__table,
        .podium-stage__discs {
          pointer-events: none;
        }
        .podium-stage__stripes {
          position: absolute;
          inset: -20% -10%;
          z-index: 0;
          opacity: 0.55;
          background:
            linear-gradient(118deg, transparent 0 38%, color-mix(in srgb, var(--stage-blue) 34%, transparent) 42%, transparent 48%),
            linear-gradient(118deg, transparent 0 58%, color-mix(in srgb, var(--stage-cyan) 22%, transparent) 63%, transparent 70%);
          filter: blur(18px);
        }
        .podium-stage__gold {
          position: absolute;
          inset: 0;
          z-index: 0;
          opacity: 0.7;
          background:
            linear-gradient(118deg, transparent 0 72%, color-mix(in srgb, var(--stage-gold) 55%, transparent) 74.5%, transparent 78%);
          filter: blur(10px);
        }
        .podium-stage__table {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 38%;
          z-index: 0;
          background:
            linear-gradient(180deg, transparent, color-mix(in srgb, var(--stage-cyan) 10%, transparent) 42%, color-mix(in srgb, var(--stage-bg-from) 70%, transparent)),
            radial-gradient(80% 60% at 50% 100%, color-mix(in srgb, var(--stage-blue) 35%, transparent), transparent 70%);
        }
        .podium-stage__body {
          position: relative;
          z-index: 2;
          width: 100%;
          display: grid;
          justify-items: center;
        }
        .podium-stage__discs {
          position: relative;
          z-index: 1;
          width: min(100%, 30rem);
          height: 7.4rem;
          margin-top: -1.15rem;
        }
        .podium-stage__disc {
          position: absolute;
          left: 50%;
          border-radius: 50%;
          transform: translateX(-50%);
        }
        .podium-stage__disc--top {
          top: 0.2rem;
          width: 74%;
          height: 3.5rem;
          background:
            radial-gradient(ellipse at 50% 28%, color-mix(in srgb, var(--stage-cyan) 70%, transparent), transparent 58%),
            linear-gradient(180deg, #1a4588, #0b1d45);
          box-shadow:
            0 0 0 2px var(--stage-blue),
            0 0 26px color-mix(in srgb, var(--stage-cyan) 60%, transparent),
            inset 0 10px 18px color-mix(in srgb, var(--stage-cyan) 34%, transparent);
        }
        .podium-stage__disc--base {
          top: 2.15rem;
          width: 100%;
          height: 4.15rem;
          background:
            radial-gradient(ellipse at 50% 20%, color-mix(in srgb, var(--stage-blue) 45%, transparent), transparent 55%),
            linear-gradient(180deg, #123066, #07122c);
          box-shadow:
            0 0 0 2px color-mix(in srgb, var(--stage-blue) 88%, transparent),
            0 0 32px color-mix(in srgb, var(--stage-blue) 48%, transparent),
            0 18px 28px rgba(0, 0, 0, 0.45);
        }
        .podium-stage--gold .podium-stage__disc--top {
          box-shadow:
            0 0 0 2px var(--stage-blue),
            0 0 0 4px color-mix(in srgb, var(--stage-gold) 78%, transparent),
            0 0 22px color-mix(in srgb, var(--stage-cyan) 55%, transparent),
            inset 0 8px 16px color-mix(in srgb, var(--stage-cyan) 28%, transparent);
        }
        @media (max-width: 767px) {
          .podium-stage {
            padding: 0;
            overflow: visible;
            border-radius: 0;
            background: transparent;
          }
          .podium-stage__stripes,
          .podium-stage__gold,
          .podium-stage__table,
          .podium-stage__discs {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
