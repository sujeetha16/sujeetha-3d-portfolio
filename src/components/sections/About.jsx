import { ABOUT, TECH_CATEGORIES } from '../../data/site-content'
import { PROJECTS } from '../../data/projects'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import TiltCard from '../ui/TiltCard'
import HoverSpotlight from '../ui/HoverSpotlight'
import Counter from '../ui/Counter'
import { ICONS } from '../ui/Icons'

const STATS = [
  { value: PROJECTS.length, label: 'Projects built' },
  { value: TECH_CATEGORIES.length, label: 'Stack domains' },
]

export default function About() {
  return (
    <section id="about" className="relative z-10 py-28 md:py-36" aria-label="About">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          {/* Narrative */}
          <div>
            <SectionHeading eyebrow="About" title={ABOUT.heading} />
            <div className="space-y-5">
              {ABOUT.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.08 * i} as="p" className="leading-relaxed text-mist">
                  {p}
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3} className="mt-10">
              <div className="glass inline-flex items-center gap-4 rounded-xl px-5 py-4">
                <span className="font-mono text-[10px] uppercase tracking-widest2 text-accent-bright">
                  Pipeline
                </span>
                <span className="hidden h-4 w-px bg-line sm:block" />
                <p className="font-mono text-xs text-slate-300">
                  problem → design → build → test → ship
                </p>
              </div>
            </Reveal>
          </div>

          {/* Stats strip — real, derivable counts */}
          <Reveal delay={0.2} className="mt-12 grid grid-cols-3 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="glass rounded-xl px-4 py-5 text-center">
                <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-widest2 text-mist">
                  {s.label}
                </div>
              </div>
            ))}
          </Reveal>

          {/* Pillar cards */}
          <div className="mt-10 grid content-start gap-5 sm:grid-cols-2">
            {ABOUT.pillars.map((pillar, i) => {
              const Icon = ICONS[pillar.icon]
              return (
                <Reveal key={pillar.title} delay={0.1 * i}>
                  <HoverSpotlight className="h-full rounded-2xl" color="79, 124, 255">
                    <TiltCard className="h-full">
                      <article className="glass group flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-glow">
                        <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent-bright transition-all duration-300 group-hover:scale-110 group-hover:text-white">
                          <Icon size={22} />
                        </span>
                        <h3 className="font-display text-lg font-semibold tracking-wide text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-mist">{pillar.text}</p>
                      </article>
                    </TiltCard>
                  </HoverSpotlight>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}