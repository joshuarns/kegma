/** Encabezado de sección: índice + eyebrow, titular y texto opcional. */
export default function SectionHead({ index, eyebrow, title, text, light = false, align = 'left', className = '', children }) {
  return (
    <header className={`reveal ${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-4xl'} ${className}`}>
      {eyebrow && (
        <p className={`eyebrow mb-6 ${light ? 'text-signal-soft' : 'text-signal'}`}>
          {index && <span className="shrink-0 opacity-60">{index} /</span>}
          {eyebrow}
        </p>
      )}
      <h2 className="display-lg">{title}</h2>
      {text && <p className={`lead mt-6 ${light ? 'text-white/70' : 'text-steel-600'}`}>{text}</p>}
      {children}
    </header>
  )
}
