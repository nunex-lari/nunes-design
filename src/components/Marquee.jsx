export default function Marquee({ items, className = '' }) {
  const row = items.map((t, i) => (
    <span key={i} className="marquee__item">
      {t}
      <span className="marquee__sep">●</span>
    </span>
  ))
  return (
    <div className={`marquee ${className}`} aria-label={items.join(', ')}>
      <div className="marquee__track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  )
}
