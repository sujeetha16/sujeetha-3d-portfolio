import { usePrefersReducedMotion } from '../../hooks/useAppState'

/**
 * Infinite horizontal marquee. Duplicates content and translates -50% so the
 * loop is seamless. Pauses (static) under prefers-reduced-motion.
 */
export default function Marquee({ items, speed = 38, className = '', itemClassName = '' }) {
  const reduced = usePrefersReducedMotion()

  const Row = (
    <div className="flex w-max shrink-0 items-center" aria-hidden="true">
      {items.map((it, i) => (
        <span key={i} className={`flex items-center ${itemClassName}`}>
          <span className="px-6 font-mono text-xs uppercase tracking-widest2 text-slate-400">
            {it}
          </span>
          <span className="text-accent/40">/</span>
        </span>
      ))}
    </div>
  )

  return (
    <div className={`marquee-mask relative overflow-hidden ${className}`}>
      <div
        className={`flex w-max ${reduced ? '' : 'animate-marquee'}`}
        style={{ '--marquee-duration': `${speed}s` }}
      >
        {Row}
        {Row}
      </div>
    </div>
  )
}
