/** Static poster only — videos live in VideoGrid / VideoCard. */
export default function ProjectMedia({
  poster,
  alt,
  priority = false,
  fallbackSrc,
}) {
  return (
    <div className="pf-media">
      <img
        src={poster}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        width={640}
        height={400}
        onError={(e) => {
          const el = e.currentTarget;
          if (fallbackSrc && !el.dataset.fallback) {
            el.dataset.fallback = "1";
            el.src = fallbackSrc;
          }
        }}
      />
    </div>
  );
}
