import { useEffect, useState } from 'react'

/** Reactive prefers-reduced-motion flag. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

/** True on touch-primary devices. */
export function useCoarsePointer() {
  const [coarse] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches
  )
  return coarse
}

/**
 * Device performance tier used to scale the 3D experience.
 *   high   -> full particle counts, antialiasing, dpr up to 2
 *   medium -> moderate counts
 *   low    -> mobile / weak hardware: minimal particles, dpr 1, no AA
 */
export function getDeviceTier() {
  if (typeof window === 'undefined') return 'high'
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const cores = navigator.hardwareConcurrency || 4
  const mem = navigator.deviceMemory || 8 // GB, Chromium only

  if (coarse && (cores <= 4 || mem <= 4)) return 'low'
  if (!coarse && cores >= 8 && mem >= 8) return 'high'
  if (cores <= 4 || mem <= 2) return 'low'
  return 'medium'
}

export function useDeviceTier() {
  const [tier] = useState(getDeviceTier)
  return tier
}

/** Convenience bundle. */
export function useAppState() {
  const reducedMotion = usePrefersReducedMotion()
  const coarsePointer = useCoarsePointer()
  const tier = useDeviceTier()
  return { reducedMotion, coarsePointer, tier }
}