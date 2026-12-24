/** Static poster only — videos live in VideoGrid / VideoCard. */
export default function ProjectMedia({
  poster,
  alt,
  priority = false,
  fallbackSrc,
  fit = "contain",
}) {
  const onError = (e) => {
    const el = e.currentTarget
    if (fallbackSrc && !el.dataset.fallback) {
      el.dataset.fallback = "1"
      el.src = fallbackSrc
      const sibling = el.parentElement?.querySelector(".pf-media-bg")
      if (sibling) sibling.src = fallbackSrc
    }
  }

  return (
    <div className={`pf-media pf-media--${fit}`}>
      <img
        className="pf-media-bg"
        src={poster}
        alt=""
        aria-hidden="true"
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        width={640}
        height={400}
        onError={onError}
      />
      <img
        className="pf-media-fg"
        src={poster}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        width={640}
        height={400}
        onError={onError}
      />
    </div>
  )
}
