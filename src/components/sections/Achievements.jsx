import { ACHIEVEMENTS } from '../../data/site-content'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import TiltCard from '../ui/TiltCard'
import HoverSpotlight from '../ui/HoverSpotlight'
import { ICONS } from '../ui/Icons'

/**
 * ACHIEVEMENTS — verified milestones only.
 * No fabricated rankings, certifications, internships or statistics.
 */
export default function Achievements() {
  return (
    <section className="relative z-10 py-28 md:py-36" aria-label="Achievements">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Achievements"
          title="VERIFIED MILESTONES"
          lede="Real experiences, presented and built — nothing inflated."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => {
            const Icon = ICONS[a.icon]
            return (
              <Reveal key={a.title} delay={0.07 * i} className={i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}>
                <HoverSpotlight className="h-full rounded-2xl">
                  <TiltCard className="h-full">
                    <article className="glass group flex h-full items-start gap-4 rounded-2xl p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-glow">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent-bright transition-all duration-300 group-hover:scale-110 group-hover:text-white">
                        <Icon size={21} />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-white">{a.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-mist">{a.text}</p>
                      </div>
                    </article>
                  </TiltCard>
                </HoverSpotlight>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}