import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FaInstagram } from 'react-icons/fa'
import SectionBackdrop from '../ui/SectionBackdrop'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../../config/constants'
import { captionAlt, fetchInstagramFeed, formatRelativeEs } from '../../lib/instagramFeed'

function SkeletonCard() {
  return (
    <li className="ig-card ig-card--skeleton" aria-hidden="true">
      <div className="ig-card__media" />
    </li>
  )
}

function PostCard({ post }) {
  const alt = captionAlt(post.caption)
  const relative = formatRelativeEs(post.timestamp)
  return (
    <li className="ig-card">
      <a
        href={post.permalink}
        target="_blank"
        rel="noopener noreferrer"
        className="ig-card__link"
        aria-label={`Ver publicación en Instagram${relative ? ` · ${relative}` : ''}`}
        data-analytics="click_instagram"
      >
        <div className="ig-card__media">
          <img
            src={post.imageUrl}
            alt={alt}
            width={400}
            height={400}
            loading="lazy"
            decoding="async"
            className="ig-card__img"
          />
          {(post.mediaType === 'VIDEO' || post.mediaType === 'CAROUSEL_ALBUM') && (
            <span className="ig-card__badge" aria-hidden="true">
              {post.mediaType === 'VIDEO' ? '▶' : '◫'}
            </span>
          )}
        </div>
        {relative ? <span className="ig-card__time">{relative}</span> : null}
      </a>
    </li>
  )
}

function FollowCta({ compact = false }) {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={compact ? 'btn-green ig-follow' : 'btn-green'}
      aria-label={`Ver más en Instagram — perfil ${INSTAGRAM_HANDLE}`}
      data-analytics="click_instagram"
    >
      <FaInstagram aria-hidden="true" style={{ marginRight: '0.5rem' }} />
      Ver más en Instagram
    </a>
  )
}

export default function InstagramFeed() {
  const reduceMotion = useReducedMotion()
  const [state, setState] = useState({ status: 'loading', posts: [], reason: null })

  useEffect(() => {
    let cancelled = false
    fetchInstagramFeed().then((result) => {
      if (cancelled) return
      setState({
        status: result.ok ? 'ready' : 'fallback',
        posts: result.posts,
        reason: result.reason,
      })
    })
    return () => {
      cancelled = true
    }
  }, [])

  const showGrid = state.status === 'ready' && state.posts.length > 0
  const showSkeleton = state.status === 'loading'

  return (
    <section
      id="instagram"
      className="ig-section relative overflow-hidden"
      aria-labelledby="instagram-title"
    >
      <SectionBackdrop variant="portfolio" />
      <div className="container-xl" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="ig-header"
        >
          <p className="ig-eyebrow">Comunidad</p>
          <h2 id="instagram-title" className="ig-title">
            Síguenos en Instagram
          </h2>
          <p className="ig-desc">
            Contenido reciente de {INSTAGRAM_HANDLE}: proyectos, tips y lo que construimos en Logic Code Spot.
          </p>
        </motion.div>

        {showSkeleton && (
          <ul className="ig-grid" aria-busy="true" aria-label="Cargando publicaciones de Instagram">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={`sk-${i}`} />
            ))}
          </ul>
        )}

        {showGrid && (
          <ul className="ig-grid" aria-label="Últimas publicaciones de Instagram">
            {state.posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </ul>
        )}

        {!showSkeleton && !showGrid && (
          <div className="ig-fallback" role="status">
            <div className="ig-fallback__card">
              <FaInstagram size={36} aria-hidden="true" />
              <p>
                Síguenos en {INSTAGRAM_HANDLE} para ver proyectos, demos y novedades.
              </p>
              <FollowCta />
            </div>
          </div>
        )}

        {showGrid && (
          <div className="ig-actions">
            <FollowCta compact />
          </div>
        )}
      </div>

      <style>{`
        .ig-section { padding: clamp(4rem, 10vw, 7rem) 0; background: var(--grad-section); }
        .ig-header { text-align: center; max-width: 40rem; margin: 0 auto 2rem; }
        .ig-eyebrow {
          display: inline-block; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--c-green); margin-bottom: 0.75rem;
        }
        .ig-title {
          font-family: var(--font-heading); font-size: clamp(1.6rem, 4vw, 2.25rem);
          font-weight: 800; color: #fff; margin: 0 0 0.75rem;
        }
        .ig-desc { color: var(--text-muted); margin: 0; line-height: 1.55; font-size: 0.98rem; }
        .ig-grid {
          list-style: none; margin: 0; padding: 0;
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem;
        }
        @media (min-width: 768px) {
          .ig-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
        }
        .ig-card { min-width: 0; }
        .ig-card__link {
          display: block; text-decoration: none; color: inherit;
          border-radius: var(--r-md); overflow: hidden;
          border: 1px solid rgba(192, 200, 216, 0.12);
          background: rgba(255,255,255,0.03);
          transition: transform 0.2s var(--ease-out-expo), border-color 0.2s ease;
        }
        .ig-card__link:hover { transform: translateY(-2px); border-color: rgba(34,197,94,0.35); }
        .ig-card__media {
          position: relative; aspect-ratio: 1 / 1; width: 100%;
          background: rgba(15, 32, 68, 0.65); overflow: hidden;
        }
        .ig-card__img {
          width: 100%; height: 100%; object-fit: cover; display: block;
        }
        .ig-card__badge {
          position: absolute; top: 0.5rem; right: 0.5rem;
          width: 1.75rem; height: 1.75rem; border-radius: 999px;
          display: grid; place-items: center; font-size: 0.7rem;
          background: rgba(6,14,30,0.72); color: #fff;
        }
        .ig-card__time {
          display: block; padding: 0.45rem 0.65rem 0.6rem;
          font-size: 0.72rem; color: var(--text-dim);
        }
        .ig-card--skeleton .ig-card__media {
          animation: igPulse 1.2s ease-in-out infinite;
        }
        @keyframes igPulse {
          0%, 100% { opacity: 0.45; }
          50% { opacity: 0.85; }
        }
        .ig-actions { display: flex; justify-content: center; margin-top: 1.75rem; }
        .ig-follow { display: inline-flex; align-items: center; }
        .ig-fallback { display: flex; justify-content: center; }
        .ig-fallback__card {
          max-width: 28rem; width: 100%; text-align: center;
          padding: 2rem 1.5rem; border-radius: var(--r-lg);
          border: 1px solid rgba(192, 200, 216, 0.14);
          background: rgba(255,255,255,0.04);
          display: grid; gap: 1rem; justify-items: center; color: var(--text-muted);
        }
        @media (prefers-reduced-motion: reduce) {
          .ig-card__link:hover { transform: none; }
          .ig-card--skeleton .ig-card__media { animation: none; }
        }
      `}</style>
    </section>
  )
}
