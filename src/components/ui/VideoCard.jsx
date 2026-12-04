import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Supports a linked site preview or a video poster that switches to native controls.
 * Video src mounts only after user intent — zero autoplay audio, low CLS via 16:9.
 */
export default function VideoCard({
  id,
  src,
  href,
  poster,
  title,
  label,
  index = 0,
  isActive = false,
  onActivate,
}) {
  const videoRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (isActive) return;
    const el = videoRef.current;
    if (el) {
      el.pause();
      try {
        el.currentTime = 0;
      } catch {
        /* ignore seek before ready */
      }
    }
    setPlaying(false);
  }, [isActive]);

  const start = useCallback(() => {
    onActivate?.(id);
    setPlaying(true);
  }, [id, onActivate]);

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        start();
      }
    },
    [start],
  );

  const onPosterError = useCallback((e) => {
    const el = e.currentTarget
    if (el.dataset.fallback) return
    el.dataset.fallback = "1"
    el.src = /\.webp$/i.test(poster)
      ? poster.replace(
          /\.webp$/i,
          /dashboard|Logiccoded|Vendelette/i.test(poster) ? ".png" : ".jpeg",
        )
      : poster
  }, [poster])

  const idleContent = (
    <>
      <img
        src={poster}
        alt=""
        className="lcs-video-poster-bg"
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        width={1280}
        height={720}
        onError={onPosterError}
      />
      <img
        src={poster}
        alt=""
        className="lcs-video-poster"
        loading="lazy"
        decoding="async"
        width={1280}
        height={720}
        onError={onPosterError}
      />
      <span className="lcs-video-scrim" aria-hidden="true" />
      {href ? (
        <span className="lcs-video-external" aria-hidden="true">
          Visitar sitio
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3zM5 5h6V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-6h-2v6H5V5z" />
          </svg>
        </span>
      ) : (
        <span className="lcs-video-play" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.14v13.72L19 12 8 5.14z" />
          </svg>
        </span>
      )}
      {label && <span className="lcs-video-chip">{label}</span>}
    </>
  );

  const tryPlay = useCallback(() => {
    videoRef.current?.play().catch(() => {});
  }, []);

  return (
    <motion.article
      className="lcs-video-card"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduceMotion ? 0.01 : 0.45,
        delay: reduceMotion ? 0 : Math.min(index * 0.07, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="lcs-video-frame">
        {!playing && href ? (
          <a
            className="lcs-video-idle lcs-video-idle-link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visitar ${title} (se abre en una pestaña nueva)`}
          >
            {idleContent}
          </a>
        ) : !playing ? (
          <button
            type="button"
            className="lcs-video-idle"
            onClick={start}
            onKeyDown={onKeyDown}
            aria-label={`Reproducir video: ${title}`}
          >
            {idleContent}
          </button>
        ) : (
          <video
            ref={videoRef}
            className="lcs-video-el"
            src={src}
            poster={poster}
            controls
            playsInline
            preload="metadata"
            controlsList="nodownload"
            title={title}
            autoPlay
            onLoadedData={tryPlay}
            onCanPlay={tryPlay}
            onEnded={() => setPlaying(false)}
          >
            Tu navegador no soporta video HTML5.
          </video>
        )}
      </div>
      <h3 className="lcs-video-title">{title}</h3>
    </motion.article>
  );
}
