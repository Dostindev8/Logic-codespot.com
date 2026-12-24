import { FiBox, FiClipboard, FiMenu } from 'react-icons/fi'
import { useRevealOnce } from '../../hooks/useRevealOnce'
import { FACILITO_SHOWCASE } from '../../data/facilitoShowcase'
import PodiumStage from '../ui/PodiumStage'

function StockList({ rows }) {
  return (
    <ul className="fac-stock">
      {rows.map((row) => (
        <li key={row.name} className="fac-stock__row">
          <div className="fac-stock__meta">
            <span className="fac-stock__name">{row.name}</span>
            <span className="fac-stock__qty">{row.qty}</span>
          </div>
          {row.status ? <span className="fac-stock__status">{row.status}</span> : null}
          <span
            className="fac-stock__track"
            aria-hidden="true"
            style={{ '--bar': `${row.bar}%` }}
          >
            <span className="fac-stock__fill" />
          </span>
        </li>
      ))}
    </ul>
  )
}

function ProductCards() {
  const { inventory, billing } = FACILITO_SHOWCASE
  return (
    <>
      <article className="fac-card">
        <span className="fac-card__icon" aria-hidden="true"><FiBox /></span>
        <h3 className="fac-card__title">{inventory.title}</h3>
        <p className="fac-card__body">{inventory.body}</p>
        <StockList rows={inventory.rows} />
      </article>
      <article className="fac-card">
        <span className="fac-card__icon" aria-hidden="true"><FiClipboard /></span>
        <h3 className="fac-card__title">{billing.title}</h3>
        <p className="fac-card__body">{billing.body}</p>
      </article>
    </>
  )
}

export default function FacilitoShowcase() {
  const [ref, armed, shown] = useRevealOnce()
  const { brand, logo, planCta, chargeLabel } = FACILITO_SHOWCASE

  return (
    <div
      ref={ref}
      className={`fac-showcase stage-reveal${armed ? ' is-armed' : ''}${shown ? ' is-in' : ''}`}
    >
      <PodiumStage tone="gold" className="fac-showcase__stage">
        <div className="fac-phone">
          <div className="fac-phone__chrome">
            <header className="fac-phone__bar">
              <span className="fac-phone__brand">
                <picture>
                  <source srcSet={logo.avif} type="image/avif" />
                  <source srcSet={logo.webp} type="image/webp" />
                  <img
                    src={logo.png}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <span>{brand}</span>
              </span>
              <a
                className="fac-phone__plan"
                href={planCta.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {planCta.label}
              </a>
              <span className="fac-phone__menu" aria-hidden="true"><FiMenu /></span>
            </header>
            <div className="fac-phone__pos" aria-hidden="true">
              <span className="fac-phone__charge">{chargeLabel}</span>
            </div>
          </div>
          <div className="fac-phone__cards">
            <a
              className="fac-phone__plan fac-phone__plan--mobile"
              href={planCta.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {planCta.label}
            </a>
            <ProductCards />
          </div>
        </div>
      </PodiumStage>

      <style>{`
        .fac-showcase { width: 100%; min-width: 0; }
        .fac-phone {
          width: min(100%, 352px);
          margin: 0 auto 0.4rem;
        }
        .fac-phone__chrome { display: none; }
        .fac-phone__cards {
          display: grid;
          gap: 0.85rem;
          width: 100%;
        }
        .fac-phone__plan--mobile {
          display: inline-flex;
          min-height: 44px;
          align-items: center;
          justify-content: center;
          justify-self: start;
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          background: var(--fac-green);
          color: #fff;
          font-size: 0.85rem;
          font-weight: 800;
          text-decoration: none;
        }
        .fac-phone__plan--mobile:focus-visible {
          outline: 2px solid var(--stage-cyan);
          outline-offset: 2px;
        }
        .fac-card {
          min-width: 0;
          padding: 1rem 1rem 1.05rem;
          border-radius: 1.15rem;
          background: var(--fac-card);
          color: var(--fac-ink);
          box-shadow: 0 10px 28px rgba(5, 11, 31, 0.18);
        }
        .fac-card__icon {
          display: inline-flex;
          width: 2.25rem;
          height: 2.25rem;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.7rem;
          border-radius: 0.7rem;
          background: color-mix(in srgb, var(--fac-green) 14%, white);
          color: var(--fac-green);
          font-size: 1.1rem;
        }
        .fac-card__title {
          margin: 0 0 0.35rem;
          color: var(--fac-ink);
          font-family: var(--font-heading);
          font-size: 1.2rem;
          font-weight: 800;
          line-height: 1.2;
          overflow-wrap: anywhere;
        }
        .fac-card__body {
          margin: 0;
          color: #3d4c63;
          font-size: 0.92rem;
          line-height: 1.5;
        }
        .fac-stock {
          display: grid;
          gap: 0.7rem;
          margin: 0.9rem 0 0;
          padding: 0;
          list-style: none;
        }
        .fac-stock__meta {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 0.75rem;
        }
        .fac-stock__name,
        .fac-stock__qty {
          color: var(--fac-ink);
          font-size: 0.9rem;
          font-weight: 700;
        }
        .fac-stock__qty { white-space: nowrap; }
        .fac-stock__status {
          display: inline-flex;
          margin-top: 0.25rem;
          padding: 0.08rem 0.42rem;
          border-radius: 999px;
          background: var(--fac-danger-bg);
          color: var(--fac-danger);
          font-size: 0.72rem;
          font-weight: 800;
        }
        .fac-stock__track {
          display: block;
          height: 0.38rem;
          margin-top: 0.35rem;
          overflow: hidden;
          border-radius: 999px;
          background: #e7edf5;
        }
        .fac-stock__fill {
          display: block;
          width: var(--bar);
          height: 100%;
          border-radius: inherit;
          background: var(--fac-amber);
          transform: scaleX(1);
          transform-origin: left center;
        }
        .stage-reveal.is-armed:not(.is-in) .fac-stock__fill { transform: scaleX(0); }
        .stage-reveal.is-armed.is-in .fac-stock__fill {
          transform: scaleX(1);
          transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (min-width: 768px) {
          .fac-phone {
            padding: 0.55rem;
            border-radius: 28px;
            background: linear-gradient(180deg, #12a06c, var(--fac-green) 55%, #046644);
            box-shadow: 0 28px 60px rgba(0, 0, 0, 0.45);
          }
          .fac-phone__chrome { display: block; }
          .fac-phone__bar,
          .fac-phone__cards,
          .fac-phone__pos {
            background: var(--fac-screen);
          }
          .fac-phone__bar {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.7rem 0.7rem 0.45rem;
            border-radius: 22px 22px 0 0;
          }
          .fac-phone__brand {
            display: inline-flex;
            min-width: 0;
            align-items: center;
            gap: 0.35rem;
            color: var(--fac-green);
            font-family: var(--font-heading);
            font-size: 0.95rem;
            font-weight: 800;
          }
          .fac-phone__brand img {
            width: 1.7rem;
            height: 1.7rem;
            object-fit: contain;
            border-radius: 0.35rem;
          }
          .fac-phone__plan {
            display: inline-flex;
            min-height: 44px;
            margin-left: auto;
            align-items: center;
            padding: 0.35rem 0.75rem;
            border-radius: 999px;
            background: var(--fac-green);
            color: #fff;
            font-size: 0.78rem;
            font-weight: 800;
            text-decoration: none;
            white-space: nowrap;
          }
          .fac-phone__plan:focus-visible {
            outline: 2px solid var(--stage-blue);
            outline-offset: 2px;
          }
          .fac-phone__menu {
            display: inline-flex;
            width: 1.6rem;
            height: 1.6rem;
            flex: 0 0 auto;
            align-items: center;
            justify-content: center;
            color: #334155;
            pointer-events: none;
          }
          .fac-phone__pos {
            display: flex;
            justify-content: center;
            height: 1.55rem;
            overflow: hidden;
            padding: 0 0.75rem;
          }
          .fac-phone__charge {
            display: flex;
            width: 100%;
            height: 2.7rem;
            align-items: flex-end;
            justify-content: center;
            margin-top: -1.25rem;
            padding-bottom: 0.28rem;
            border-radius: 0.8rem 0.8rem 0 0;
            background: var(--fac-green);
            color: #fff;
            font-size: 0.85rem;
            font-weight: 800;
            pointer-events: none;
          }
          .fac-phone__plan--mobile { display: none; }
          .fac-phone__cards {
            gap: 0.7rem;
            padding: 0.7rem 0.7rem 0.9rem;
            border-radius: 0 0 22px 22px;
          }
          .fac-card { box-shadow: none; border: 1px solid #e6edf5; }
        }
        @media (max-width: 767px) {
          .fac-showcase { padding-inline: 0; }
          .fac-phone { width: 100%; }
        }
        @media (hover: hover) and (min-width: 768px) {
          .fac-phone__plan:hover { background: #046644; }
        }
        @media (prefers-reduced-motion: reduce) {
          .stage-reveal.is-armed:not(.is-in) .fac-stock__fill,
          .stage-reveal.is-armed.is-in .fac-stock__fill {
            transform: scaleX(1);
            transition: none;
          }
        }
      `}</style>
    </div>
  )
}
