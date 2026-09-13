import { useEffect, useRef } from 'react'
import { useCoarsePointer, usePrefersReducedMotion } from '../../hooks/useAppState'

/**
 * Soft electric-blue glow that trails the cursor (desktop only).
 * Purely decorative ambience — the native cursor stays visible.
 */
export default function CursorGlow() {
  const ref = useRef(null)
  const coarse = useCoarsePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = !coarse && !reduced

  useEffect(() => {
    if (!enabled) return undefined

    let raf
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const target = { ...pos }

    const onMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
    }

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.12
      pos.y += (target.y - pos.y) * 0.12
      if (ref.current) {
        ref.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[2] h-[520px] w-[520px] rounded-full opacity-70 mix-blend-screen"
      style={{
        background:
          'radial-gradient(circle, rgba(79,124,255,0.10) 0%, rgba(79,124,255,0.04) 38%, transparent 65%)',
      }}
    />
  )
}