import { useState } from 'react'
import { FiBox, FiCpu, FiGlobe } from 'react-icons/fi'
import { useRevealOnce } from '../../hooks/useRevealOnce'
import { FOUNDER_CARD } from '../../data/founder.data'
import PodiumStage from '../ui/PodiumStage'

const ROW_ICONS = {
  facilito: FiBox,
  ia: FiCpu,
  latam: FiGlobe,
}

export default function FounderCard() {
  const [ref, armed, shown] = useRevealOnce()
  const [photoErr, setPhotoErr] = useState(false)
  const card = FOUNDER_CARD

  return (
    <div
      ref={ref}
      className={`founder-stage stage-reveal${armed ? ' is-armed' : ''}${shown ? ' is-in' : ''}`}
    >
      <p className="founder-stage__pill">
        <span className="founder-stage__dot" aria-hidden="true" />
        {card.pill}
      </p>
      <p className="founder-stage__mark" aria-hidden="true">{card.watermark}</p>

      <PodiumStage tone="blue" className="founder-stage__podium" label="Tarjeta del fundador">
        <article className="founder-card">
          <img
            className="founder-card__badge"
            src={card.logo.src}
            alt=""
            aria-hidden="true"
            width={card.logo.width}
            height={card.logo.height}
            loading="lazy"
            decoding="async"
          />
          <div className="founder-card__avatar">
            {!photoErr ? (
              <picture>
                <source srcSet={card.photo.avif} type="image/avif" />
                <source srcSet={card.photo.webp} type="image/webp" />
                <img
                  src={card.photo.jpg}
                  alt={card.photo.alt}
                  width={card.photo.width}
                  height={card.photo.height}
                  loading="lazy"
                  decoding="async"
                  onError={() => setPhotoErr(true)}
                />
              </picture>
            ) : (
              <span aria-hidden="true">{card.initials}</span>
            )}
          </div>
          <h2 className="founder-card__name">{card.name}</h2>
          <p className="founder-card__role">{card.role}</p>
          <p className="founder-card__meta">{card.meta}</p>
          <hr className="founder-card__rule" />
          <ul className="founder-card__chips" aria-label="Tecnologías">
            {card.chips.map((chip) => <li key={chip}>{chip}</li>)}
          </ul>
          <hr className="founder-card__rule" />
          <ul className="founder-card__rows">
            {card.rows.map((row) => {
              const Icon = ROW_ICONS[row.id]
              return (
                <li key={row.id} className="founder-card__row">
                  <span className="founder-card__row-icon" aria-hidden="true"><Icon /></span>
                  <span>
                    <strong>{row.label}</strong>
                    <span>{row.description}</span>
                  </span>
                </li>
              )
            })}
          </ul>
          <p className="founder-card__footer">{card.footer}</p>
        </article>
      </PodiumStage>

      <style>{`
        .founder-stage {
          position: relative;
          width: 100%;
          max-width: 40rem;
          margin: 0 auto;
          padding-bottom: calc(5.5rem + env(safe-area-inset-bottom, 0px));
        }
        .founder-stage__pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          margin: 0 0 0.85rem;
          padding: 0.45rem 0.8rem;
          border: 1px solid color-mix(in srgb, var(--stage-muted) 35%, transparent);
          border-radius: 999px;
          background: color-mix(in srgb, var(--stage-bg-from) 82%, transparent);
          color: #fff;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.08em;
        }
        .founder-stage__dot {
          width: 0.5rem;
          height: 0.5rem;
          border-radius: 50%;
          background: var(--c-green);
        }
        .founder-stage__mark {
          display: none;
        }
        .founder-card {
          position: relative;
          width: min(100%, 556px);
          padding: 1.6rem 1.15rem 1.15rem;
          border: 2px solid transparent;
          border-radius: 28px;
          background:
            linear-gradient(165deg, rgba(10, 26, 63, 0.94), rgba(5, 11, 31, 0.96)) padding-box,
            linear-gradient(135deg, var(--stage-gold), var(--stage-blue)) border-box;
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--stage-cyan) 25%, transparent),
            0 0 36px color-mix(in srgb, var(--stage-blue) 28%, transparent),
            0 24px 48px rgba(0, 0, 0, 0.4);
          text-align: center;
        }
        .founder-card__badge {
          position: absolute;
          top: 0.85rem;
          right: 0.85rem;
          width: 2.1rem;
          height: 2.1rem;
          object-fit: contain;
        }
        .founder-card__avatar {
          display: grid;
          place-items: center;
          width: 128px;
          height: 128px;
          margin: 0.4rem auto 0.9rem;
          overflow: hidden;
          border-radius: 50%;
          background: var(--stage-bg-to);
          color: #fff;
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 800;
          box-shadow:
            0 0 0 3px var(--stage-cyan),
            0 0 22px color-mix(in srgb, var(--stage-cyan) 45%, transparent);
        }
        .founder-card__avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 18%;
        }
        .founder-card__name {
          margin: 0;
          color: #fff;
          font-family: var(--font-heading);
          font-size: clamp(1.55rem, 4vw, 2rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.15;
        }
        .founder-card__role {
          margin: 0.4rem 0 0.25rem;
          color: var(--founder-violet);
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .founder-card__meta {
          margin: 0;
          color: var(--stage-muted);
          font-size: 0.92rem;
        }
        .founder-card__rule {
          width: 100%;
          height: 1px;
          margin: 0.95rem 0;
          border: 0;
          background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--stage-muted) 45%, transparent), transparent);
        }
        .founder-card__chips,
        .founder-card__rows {
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .founder-card__chips {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.45rem;
        }
        .founder-card__chips li {
          padding: 0.38rem 0.7rem;
          border: 1px solid color-mix(in srgb, var(--stage-blue) 55%, transparent);
          border-radius: 999px;
          background: color-mix(in srgb, var(--stage-blue) 18%, transparent);
          color: #fff;
          font-size: 0.78rem;
          font-weight: 700;
        }
        .founder-card__rows {
          display: grid;
          gap: 0.5rem;
          text-align: left;
        }
        .founder-card__row {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          min-height: 3.4rem;
          padding: 0.55rem 0.75rem;
          border: 1px solid color-mix(in srgb, var(--stage-blue) 35%, transparent);
          border-radius: 0.9rem;
          background: color-mix(in srgb, var(--stage-bg-from) 55%, transparent);
        }
        .founder-card__row-icon {
          display: inline-flex;
          width: 2.1rem;
          height: 2.1rem;
          flex: 0 0 auto;
          align-items: center;
          justify-content: center;
          border-radius: 0.65rem;
          background: color-mix(in srgb, var(--stage-blue) 22%, transparent);
          color: var(--stage-cyan);
        }
        .founder-card__row strong,
        .founder-card__row span span {
          display: block;
        }
        .founder-card__row strong {
          color: #fff;
          font-size: 0.92rem;
        }
        .founder-card__row span span {
          color: var(--stage-muted);
          font-size: 0.78rem;
          line-height: 1.35;
        }
        .founder-card__footer {
          margin: 0.9rem 0 0;
          padding-right: 3.6rem;
          color: var(--stage-muted);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.12em;
        }
        @media (min-width: 768px) {
          .founder-stage { padding-bottom: 1.5rem; }
          .founder-card { padding: 1.9rem 1.5rem 1.3rem; }
          .founder-card__footer { padding-right: 0; }
          .founder-card__avatar { width: 160px; height: 160px; }
          .founder-stage__pill {
            position: absolute;
            left: 0.4rem;
            bottom: 1.3rem;
            z-index: 3;
            margin: 0;
          }
        }
        @media (min-width: 1024px) {
          .founder-stage__mark {
            display: block;
            position: absolute;
            right: -1.6rem;
            bottom: 34%;
            z-index: 4;
            margin: 0;
            color: #fff;
            font-family: var(--font-heading);
            font-size: 1.35rem;
            font-weight: 800;
            letter-spacing: -0.03em;
            line-height: 1.05;
            opacity: 0.16;
            pointer-events: none;
            writing-mode: vertical-rl;
            transform: rotate(180deg);
          }
        }
        @media (hover: hover) {
          .founder-card { transition: transform 250ms cubic-bezier(0.22, 1, 0.36, 1); }
          .founder-card:hover { transform: translateY(-3px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .founder-card,
          .founder-card:hover { transition: none; transform: none; }
        }
      `}</style>
    </div>
  )
}
