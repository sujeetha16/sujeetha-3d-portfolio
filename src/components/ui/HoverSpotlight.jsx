import { useRef } from 'react'
import { useCoarsePointer, usePrefersReducedMotion } from '../../hooks/useAppState'

/**
 * Wraps content in a panel with a soft radial spotlight that follows the
 * pointer. Painted behind the child (so translucent glass shows it through),
 * disabled on touch devices and under prefers-reduced-motion.
 *
 * `color` is an "r, g, b" string used for the glow.
 */
export default function HoverSpotlight({
  children,
  className = '',
  color = '79, 124, 255',
}) {
  const ref = useRef(null)
  const coarse = useCoarsePointer()
  const reduced = usePrefersReducedMotion()
  const disabled = coarse || reduced

  function onMove(e) {
    if (disabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group/spot relative isolate overflow-hidden ${className}`}
      style={{ '--spot': color }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(var(--spot), 0.16), transparent 70%)',
        }}
      />
      {children}
    </div>
  )
}
