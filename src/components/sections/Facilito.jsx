import { motion, useReducedMotion } from 'framer-motion'
import SectionBackdrop from '../ui/SectionBackdrop'
import { FACILITO_CONTENT } from '../../content/facilito'

function ProductStat({ value, label }) {
  return (
    <div className="facilito-stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

function FeatureCard({ icon, label, state }) {
  return (
    <li className="facilito-feature">
      <span className="facilito-feature__icon" aria-hidden="true">{icon}</span>
      <span className="facilito-feature__label">{label}</span>
      {state === 'proximamente' && <span className="facilito-feature__status">Próximamente</span>}
    </li>
  )
}

export default function Facilito() {
  const reduceMotion = useReducedMotion()
  const { badge, title, description, stats, features, floatingBadges, ctas, image } = FACILITO_CONTENT
  const entrance = (delay = 0) => reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-48px' },
        transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
      }

  return (
    <section id="facilito" aria-labelledby="facilito-title" className="facilito-section relative overflow-hidden">
      <SectionBackdrop variant="factp" />
      <div className="facilito-section__glow facilito-section__glow--blue" aria-hidden="true" />
      <div className="facilito-section__glow facilito-section__glow--green" aria-hidden="true" />

      <div className="container-xl relative z-10 mx-auto">
        <div className="facilito-layout">
          <div className="facilito-copy">
            <motion.p {...entrance()} className="facilito-eyebrow">
              <span aria-hidden="true" />
              {badge}
            </motion.p>

            <motion.h2 {...entrance(0.04)} id="facilito-title" className="facilito-title">
              <span>{title[0]}</span>
              <span className="facilito-title__gradient">{title[1]}</span>
              <span className="facilito-title__gradient">{title[2]}</span>
            </motion.h2>

            <motion.div {...entrance(0.08)} className="facilito-divider" aria-hidden="true" />
            <motion.p {...entrance(0.12)} className="facilito-description">{description}</motion.p>

            <motion.ul {...entrance(0.16)} className="facilito-stats" aria-label="Características del servicio">
              {stats.map((stat) => <li key={stat.value}><ProductStat {...stat} /></li>)}
            </motion.ul>

            <motion.ul {...entrance(0.2)} className="facilito-features" aria-label="Funciones de Facilito">
              {features.map((feature) => <FeatureCard key={feature.label} {...feature} />)}
            </motion.ul>

            <motion.div {...entrance(0.24)} className="facilito-actions">
              <a
                href={ctas.primary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="facilito-button facilito-button--primary"
              >
                {ctas.primary.label}<span aria-hidden="true">↗</span>
              </a>
              <a
                href={ctas.secondary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="facilito-button facilito-button--secondary"
              >
                {ctas.secondary.label}
              </a>
            </motion.div>
          </div>

          <motion.div
            {...(reduceMotion ? {} : {
              initial: { opacity: 0, x: 24 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true, margin: '-48px' },
              transition: { duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
            })}
            className="facilito-visual"
          >
            <div className="facilito-device">
              <picture>
                <source srcSet={image.avif} type="image/avif" />
                <img
                  src={image.webp}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  className="facilito-device__image"
                />
              </picture>
            </div>
            <ul className="facilito-floating-badges" aria-label="Funciones destacadas">
              {floatingBadges.map((label) => <li key={label}>{label}</li>)}
            </ul>
          </motion.div>
        </div>
      </div>

      <style>{`
        .facilito-section {
          isolation: isolate;
          padding: clamp(6rem, 11vw, 9.5rem) 0;
        }
        .facilito-section__glow {
          position: absolute;
          z-index: -1;
          pointer-events: none;
          border-radius: 50%;
          filter: blur(60px);
        }
        .facilito-section__glow--blue {
          width: min(60vw, 700px);
          aspect-ratio: 1;
          top: -20%;
          left: -12%;
          background: radial-gradient(circle, rgba(59,130,246,.1), transparent 70%);
        }
        .facilito-section__glow--green {
          width: min(45vw, 500px);
          aspect-ratio: 1;
          right: -8%;
          bottom: -12%;
          background: radial-gradient(circle, rgba(16,185,129,.08), transparent 70%);
        }
        .facilito-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          align-items: center;
          gap: clamp(3rem, 7vw, 6rem);
        }
        .facilito-copy { min-width: 0; }
        .facilito-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: .55rem;
          margin: 0 0 1.75rem;
          padding: .4rem .8rem;
          border: 1px solid rgba(59,130,246,.28);
          border-radius: 999px;
          background: rgba(59,130,246,.13);
          color: var(--c-silver-light);
          font-size: .75rem;
          font-weight: 700;
          letter-spacing: .1em;
        }
        .facilito-eyebrow > span {
          width: .45rem;
          height: .45rem;
          border-radius: 50%;
          background: #60a5fa;
          box-shadow: 0 0 8px #60a5fa;
        }
        .facilito-title {
          display: grid;
          gap: .02em;
          margin: 0;
          color: #fff;
          font-family: var(--font-heading);
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          font-weight: 800;
          letter-spacing: -.04em;
          line-height: 1.08;
          overflow-wrap: anywhere;
        }
        .facilito-title__gradient {
          width: fit-content;
          max-width: 100%;
          color: #60a5fa;
          background: linear-gradient(90deg, #60a5fa 0%, #34d399 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .facilito-divider {
          width: min(60%, 20rem);
          height: 1px;
          margin: 1.5rem 0;
          background: linear-gradient(90deg, rgba(59,130,246,.5), transparent);
        }
        .facilito-description {
          max-width: 34rem;
          margin: 0;
          color: rgba(255,255,255,.76);
          font-size: clamp(1rem, 1.8vw, 1.125rem);
          line-height: 1.75;
        }
        .facilito-stats,
        .facilito-features,
        .facilito-floating-badges {
          padding: 0;
          list-style: none;
        }
        .facilito-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr));
          gap: .75rem;
          margin: 2rem 0;
        }
        .facilito-stats > li { min-width: 0; }
        .facilito-stat {
          display: grid;
          min-height: 4.25rem;
          align-content: center;
          gap: .15rem;
          padding: .65rem .8rem;
          border: 1px solid rgba(255,255,255,.1);
          border-radius: 1rem;
          background: rgba(255,255,255,.045);
          text-align: center;
        }
        .facilito-stat strong {
          color: #fff;
          font-size: clamp(.85rem, 1.5vw, 1.1rem);
          line-height: 1.2;
        }
        .facilito-stat span { color: rgba(255,255,255,.62); font-size: .72rem; }
        .facilito-features {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: .7rem;
          margin: 0 0 2rem;
        }
        .facilito-feature {
          display: flex;
          min-width: 0;
          min-height: 3.5rem;
          align-items: center;
          gap: .75rem;
          padding: .7rem .85rem;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: .9rem;
          background: rgba(255,255,255,.04);
          color: rgba(255,255,255,.9);
          font-size: .9rem;
        }
        .facilito-feature__icon { flex: 0 0 auto; }
        .facilito-feature__label { min-width: 0; flex: 1; }
        .facilito-feature__status {
          flex: 0 0 auto;
          color: var(--c-primary-light);
          font-size: .68rem;
          font-weight: 700;
        }
        .facilito-actions { display: flex; flex-wrap: wrap; gap: .8rem; }
        .facilito-button {
          display: inline-flex;
          min-height: 48px;
          align-items: center;
          justify-content: center;
          gap: .6rem;
          padding: .7rem 1.15rem;
          border: 1px solid transparent;
          border-radius: 999px;
          font-size: .9rem;
          font-weight: 700;
          text-align: center;
          text-decoration: none;
          transition: transform .2s ease, border-color .2s ease, background .2s ease;
        }
        .facilito-button:hover { transform: translateY(-2px); }
        .facilito-button--primary {
          background: linear-gradient(135deg, #1e40af, #0f2044);
          color: #fff;
        }
        .facilito-button--secondary {
          border-color: rgba(52,211,153,.35);
          background: rgba(16,185,129,.08);
          color: var(--c-accent-light);
        }
        .facilito-visual {
          position: relative;
          display: grid;
          justify-items: center;
          min-width: 0;
        }
        .facilito-device {
          position: relative;
          width: min(100%, 22rem);
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 1.5rem;
          background: var(--lcs-navy-950);
          box-shadow: 0 32px 72px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.04);
          aspect-ratio: 350 / 590;
        }
        .facilito-device picture,
        .facilito-device__image {
          display: block;
          width: 100%;
          height: 100%;
        }
        .facilito-device__image { object-fit: cover; }
        .facilito-floating-badges {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: .5rem;
          margin: 1rem 0 0;
        }
        .facilito-floating-badges li {
          padding: .55rem .75rem;
          border: 1px solid rgba(59,130,246,.24);
          border-radius: 999px;
          background: rgba(7,9,22,.86);
          color: var(--c-silver-light);
          font-size: .75rem;
          font-weight: 700;
        }
        @media (min-width: 480px) {
          .facilito-features { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .facilito-feature { min-height: 4rem; }
        }
        @media (min-width: 1024px) {
          .facilito-layout { grid-template-columns: minmax(0, 1.15fr) minmax(18rem, .85fr); }
          .facilito-visual { padding: 1rem; }
          .facilito-floating-badges li:first-child,
          .facilito-floating-badges li:last-child { position: absolute; }
          .facilito-floating-badges li:first-child { top: 18%; left: 0; }
          .facilito-floating-badges li:last-child { right: 0; bottom: 20%; }
        }
        @media (max-width: 360px) {
          .facilito-section .container-xl { padding-inline: 1rem; }
          .facilito-actions { display: grid; }
          .facilito-button { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .facilito-button { transition: none; }
          .facilito-button:hover { transform: none; }
        }
      `}</style>
    </section>
  )
}
