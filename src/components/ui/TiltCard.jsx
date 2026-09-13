import { useRef } from 'react'
import { useCoarsePointer, usePrefersReducedMotion } from '../../hooks/useAppState'

/**
 * Glass card with a subtle 3D tilt that follows the pointer (desktop only,
 * disabled under reduced motion). Children stay flat via preserve-3d.
 */
export default function TiltCard({ children, className = '', max = 7 }) {
  const ref = useRef(null)
  const coarse = useCoarsePointer()
  const reduced = usePrefersReducedMotion()
  const disabled = coarse || reduced

  function onMove(e) {
    if (disabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    ref.current.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateY(-3px)`
  }

  function onLeave() {
    if (!ref.current) return
    ref.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`preserve-3d transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}