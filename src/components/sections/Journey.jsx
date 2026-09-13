import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { JOURNEY, JOURNEY_CREED } from '../../data/site-content'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'

/**
 * Interactive 3D-feel timeline:
 * scroll-driven glowing progress rail + perspective-tilting milestone cards.
 */
export default function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 55%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <section id="journey" className="relative z-10 py-28 md:py-36" aria-label="Journey">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Journey"
          title="THE ROAD SO FAR"
          lede="From first semester to shipping intelligent systems — and where this is heading next."
        />

        <div ref={ref} className="relative">
          {/* Rail */}
          <div aria-hidden="true" className="absolute bottom-0 left-[15px] top-0 w-px bg-line md:left-1/2" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-0 left-[15px] top-0 w-px origin-top bg-gradient-to-b from-accent-bright via-accent to-accent-dim shadow-glow md:left-1/2"
          />

          <ol className="space-y-12 md:space-y-16">
            {JOURNEY.map((m, i) => {
              const rightSide = i % 2 === 1
              return (
                <li key={m.year} className="relative md:grid md:grid-cols-2 md:gap-14">
                  {/* Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[15px] top-6 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-accent shadow-glow md:left-1/2 ${
                      m.year === 'NEXT' ? 'animate-pulse-soft' : ''
                    }`}
                  >
                    {m.year === 'NEXT' && (
                      <span className="absolute h-6 w-6 rounded-full border border-accent/50" />
                    )}
                  </span>

                  {/* Card */}
                  <Reveal
                    delay={0.05}
                    y={34}
                    className={`pl-10 md:pl-0 ${
                      rightSide ? 'md:col-start-2' : 'md:col-start-1 md:text-right'
                    }`}
                  >
                    <article
                      className="glass group rounded-2xl p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-glow"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <p className="font-mono text-xs tracking-widest2 text-accent-bright">
                        {m.year}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                        {m.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-mist">{m.text}</p>
                    </article>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>

        {/* Creed */}
        <Reveal delay={0.1} className="mt-20 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest2 text-slate-500">
            The loop that drives everything
          </p>
          <p className="mt-4 font-display text-xl font-bold tracking-wide sm:text-2xl lg:text-3xl">
            {JOURNEY_CREED.map((word, i) => (
              <span key={word}>
                <span className={i % 2 === 0 ? 'text-white' : 'text-gradient'}>{word}</span>
                {i < JOURNEY_CREED.length - 1 && (
                  <span className="mx-3 text-accent">→</span>
                )}
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  )
}