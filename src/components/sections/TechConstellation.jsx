import { Suspense, lazy } from 'react'
import { TECH_CATEGORIES } from '../../data/site-content'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Tag from '../ui/Tag'
import Marquee from '../ui/Marquee'
import { useNearView } from '../../hooks/useNearView'
import { useAppState } from '../../hooks/useAppState'

// Code-split: drei + constellation only load when this section approaches
const TechConstellationCanvas = lazy(() => import('../three/TechConstellationCanvas'))

function ConstellationFallback() {
  return (
    <div className="flex h-full items-center justify-center" aria-hidden="true">
      <div className="skeleton h-40 w-40 rounded-full opacity-40" />
    </div>
  )
}

/**
 * TECHNOLOGY CONSTELLATION — interactive 3D map of the stack.
 * The canvas mounts only while the section is near the viewport.
 */
export default function TechConstellation() {
  const [ref, inView] = useNearView()
  const { tier, reducedMotion } = useAppState()

  return (
    <section id="stack" ref={ref} className="relative z-10 py-28 md:py-36" aria-label="Technology stack">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Technology Constellation"
          title="THE STACK, MAPPED"
          lede="An interactive constellation of the languages, frameworks and tools I build with. Drag to orbit — hover a node to identify it."
          align="center"
        />

        {/* Skill marquee — decorative, real tech items */}
        <Reveal delay={0.1} className="mt-12">
          <Marquee
            items={TECH_CATEGORIES.flatMap((c) => [
              c.label.toUpperCase(),
              ...c.items,
            ])}
            speed={42}
            className="[--marquee-duration:42s]"
          />
        </Reveal>

        <Reveal>
          <div
            className="glass relative h-[440px] overflow-hidden rounded-3xl sm:h-[520px] lg:h-[600px]"
            role="img"
            aria-label="Interactive 3D constellation of technologies grouped by category: languages, data and AI, web, databases, and cloud tools"
          >
            {/* Corner ticks for the lab-instrument feel */}
            <span aria-hidden="true" className="absolute left-4 top-4 h-5 w-5 border-l border-t border-accent/40" />
            <span aria-hidden="true" className="absolute right-4 top-4 h-5 w-5 border-r border-t border-accent/40" />
            <span aria-hidden="true" className="absolute bottom-4 left-4 h-5 w-5 border-b border-l border-accent/40" />
            <span aria-hidden="true" className="absolute bottom-4 right-4 h-5 w-5 border-b border-r border-accent/40" />

            {inView && (
              <Suspense fallback={<ConstellationFallback />}>
                <TechConstellationCanvas reduced={reducedMotion} lowTier={tier === 'low'} />
              </Suspense>
            )}

            {/* Legend */}
            <ul className="pointer-events-none absolute bottom-5 left-1/2 flex max-w-[92%] -translate-x-1/2 flex-wrap justify-center gap-x-4 gap-y-2">
              {TECH_CATEGORIES.map((cat) => (
                <li key={cat.id} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-widest2 text-slate-400">
                    {cat.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Accessible text equivalent of the constellation */}
        <Reveal delay={0.15} className="mt-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TECH_CATEGORIES.map((cat) => (
              <div key={cat.id} className="glass rounded-xl p-4">
                <h3 className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest2" style={{ color: cat.color }}>
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: cat.color }} />
                  {cat.label}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <li key={item}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}