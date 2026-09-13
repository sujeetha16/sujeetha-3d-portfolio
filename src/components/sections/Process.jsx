import { PROCESS_STEPS, PROCESS_DESCRIPTION } from '../../data/site-content'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'

/**
 * Cinematic "How I Build" pipeline.
 * Desktop: horizontal rail with animated connectors.
 * Mobile: vertical rail.
 */
export default function Process() {
  return (
    <section className="relative z-10 py-28 md:py-36" aria-label="How I build">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="How I Build"
          title="FROM PROBLEM TO PRODUCT"
          lede={PROCESS_DESCRIPTION}
          align="center"
        />

        {/* Desktop rail */}
        <Reveal className="hidden lg:block">
          <ol className="relative flex items-stretch justify-between gap-3">
            {/* Connector line */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[26px] h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
            />
            {PROCESS_STEPS.map((s, i) => (
              <li key={s.step} className="group relative flex-1 text-center">
                <div className="relative mx-auto mb-5 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-accent/30 bg-ink shadow-card transition-all duration-300 group-hover:border-accent group-hover:shadow-glow">
                  <span className="font-mono text-xs text-accent-bright">{s.step}</span>
                  <span className="absolute inset-0 rounded-full bg-accent/10 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-white">
                  {s.name}
                </h3>
                <p className="mx-auto mt-2 max-w-[150px] text-xs leading-relaxed text-mist">
                  {s.caption}
                </p>
                {i < PROCESS_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-[9px] top-[22px] text-accent/60"
                  >
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Mobile / tablet vertical rail */}
        <Reveal className="lg:hidden">
          <ol className="relative ml-3 space-y-8 border-l border-line pl-8">
            {PROCESS_STEPS.map((s) => (
              <li key={s.step} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[41px] flex h-[26px] w-[26px] items-center justify-center rounded-full border border-accent/40 bg-ink font-mono text-[9px] text-accent-bright"
                >
                  {s.step}
                </span>
                <h3 className="font-display text-base font-semibold tracking-[0.12em] text-white">
                  {s.name}
                </h3>
                <p className="mt-1 text-sm text-mist">{s.caption}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}