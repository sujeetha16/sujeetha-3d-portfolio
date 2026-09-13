import { useEffect, useRef, useState } from 'react'

/**
 * Returns [ref, inView] where inView is true while the element is near the
 * viewport (including a margin). Used to lazily mount/unmount heavy 3D
 * canvases only when their section is actually on screen.
 */
export function useNearView(rootMargin = '600px 0px 600px 0px') {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return [ref, inView]
}