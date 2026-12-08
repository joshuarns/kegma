import { useEffect, useRef } from 'react'

/**
 * Número que cuenta hacia arriba al entrar en pantalla. El HTML prerenderizado ya trae el
 * valor final (SEO y sin JS); la animación solo reescribe el texto en el cliente.
 */
export default function Counter({ value, prefix = '', className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const format = (n) => prefix + n.toLocaleString('es-MX')
    let raf
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - start) / 1600)
        el.textContent = format(Math.round(value * (1 - Math.pow(1 - p, 4))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, prefix])
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix + value.toLocaleString('es-MX')}
    </span>
  )
}
