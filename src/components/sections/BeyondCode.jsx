import { BEYOND_CODE } from '../../data/site-content'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { ICONS } from '../ui/Icons'

/** BEYOND CODE — the human side, with the signature quote. */
export default function BeyondCode() {
  return (
    <section className="relative z-10 py-28 md:py-36" aria-label="Beyond code">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow="Beyond Code" title={BEYOND_CODE.heading} align="center" />

        <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
          {BEYOND_CODE.interests.map((interest, i) => {
            const Icon = ICONS[interest.icon]
            return (
              <Reveal key={interest.label} delay={0.08 * i}>
                <div className="glass group flex w-[150px] flex-col items-center gap-3 rounded-2xl px-4 py-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-glow sm:w-[170px]">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent-bright transition-all duration-300 group-hover:scale-110 group-hover:text-white">
                    <Icon size={22} />
                  </span>
                  <span className="font-display text-sm font-semibold tracking-wide text-slate-200 group-hover:text-white">
                    {interest.label}
                  </span>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.25} className="mt-16 text-center">
          <blockquote className="mx-auto max-w-xl">
            <p className="font-display text-lg italic leading-relaxed text-slate-300 sm:text-xl">
              “{BEYOND_CODE.quote}”
            </p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}