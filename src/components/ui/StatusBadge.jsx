export default function StatusBadge({ className = '' }) {
  return (
    <div className={`status-badge ${className}`}>
      <span className="status-dot" />
      Disponibles ahora
    </div>
  )
}
