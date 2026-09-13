import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in the viewport center band.
 * Returns the active section id for nav indication.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      // A narrow horizontal band around the upper-middle of the viewport
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [ids])

  return active
}