import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS } from '../../data/projects'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Tag from '../ui/Tag'
import Button from '../ui/Button'
import HoverSpotlight from '../ui/HoverSpotlight'
import { IconGitHub, IconExternal, IconArrowRight, IconPodium } from '../ui/Icons'

/** Abstract generated visual header — no image assets needed. */
function ProjectVisual({ project }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-56 items-center justify-center overflow-hidden rounded-xl border border-line sm:h-full sm:min-h-[320px]"
      style={{
        background: `radial-gradient(ellipse 90% 70% at 30% 20%, ${project.accent}14, transparent 60%), linear-gradient(160deg, #0a1020, #04060c)`,
      }}
    >
      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,255,0.05) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 80%)',
        }}
      />
      {/* Glow orb */}
      <div
        className="absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-90"
        style={{ background: `${project.accent}22`, opacity: 0.55 }}
      />
      {/* Oversized index */}
      <span className="text-outline select-none font-display text-[7rem] font-bold leading-none sm:text-[9rem]">
        {project.index}
      </span>
      {/* Category strip */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
        {project.category.map((c) => (
          <Tag key={c} color={project.accent}>
            {c}
          </Tag>
        ))}
      </div>
    </div>
  )
}

function CaseStudyRow({ label, text }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[110px_1fr] sm:gap-4">
      <dt className="font-mono text-[10px] uppercase tracking-widest2 pt-0.5 text-accent-bright">
        {label}
      </dt>
      <dd className="text-sm leading-relaxed text-slate-300">{text}</dd>
    </div>
  )
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`
}

function ProjectCard({ project, flip }) {
  const [open, setOpen] = useState(false)
  const hasCaseStudy = project.problem || project.solution

  return (
    <Reveal>
      <HoverSpotlight className="rounded-2xl" color={hexToRgb(project.accent)}>
        <article className="glass group grid overflow-hidden rounded-2xl shadow-card transition-all duration-500 hover:border-accent/35 hover:shadow-glow-lg lg:grid-cols-2">
        {/* Visual */}
        <div className={`p-3 pb-0 lg:p-4 lg:pb-4 ${flip ? 'lg:order-2' : ''}`}>
          <ProjectVisual project={project} />
        </div>

        {/* Content */}
        <div className={`flex flex-col p-6 sm:p-8 ${flip ? 'lg:order-1' : ''}`}>
          <h3 className="font-display text-2xl font-bold tracking-tight text-white">
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-mist sm:text-[15px]">
            {project.description}
          </p>

          {/* Achievement badge (verified only) */}
          {project.achievement && (
            <div
              className="mt-5 inline-flex w-fit items-center gap-2.5 rounded-lg border px-3.5 py-2"
              style={{ borderColor: `${project.accent}44`, background: `${project.accent}0d` }}
            >
              <IconPodium size={16} style={{ color: project.accent }} />
              <span className="text-xs font-medium" style={{ color: project.accent }}>
                {project.achievement}
              </span>
            </div>
          )}

          {/* Feature / highlight chips */}
          {(project.features || project.highlights) && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {(project.features || project.highlights).map((f) => (
                <li key={f}>
                  <Tag>{f}</Tag>
                </li>
              ))}
            </ul>
          )}

          {/* Tech stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>

          {/* Expandable case study */}
          {hasCaseStudy && (
            <>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="mt-6 inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-accent-bright transition-colors hover:text-white"
              >
                {open ? 'Hide case study' : 'View case study'}
                <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.25 }}>
                  <IconArrowRight size={13} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.dl
                    key="case-study"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.21, 0.65, 0.35, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 space-y-4 border-l border-accent/25 pl-5">
                      {project.problem && <CaseStudyRow label="Problem" text={project.problem} />}
                      {project.solution && <CaseStudyRow label="Solution" text={project.solution} />}
                      {project.architecture && (
                        <CaseStudyRow label="Architecture" text={project.architecture} />
                      )}
                      {project.contribution && (
                        <CaseStudyRow label="Contribution" text={project.contribution} />
                      )}
                    </div>
                  </motion.dl>
                )}
              </AnimatePresence>
            </>
          )}

          {/* Links — rendered only when real URLs exist */}
          {(project.github || project.demo) && (
            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              {project.github && (
                <Button href={project.github} variant="outline" external className="!px-4 !py-2">
                  <IconGitHub size={15} /> Code
                </Button>
              )}
              {project.demo && (
                <Button href={project.demo} variant="ghost" external className="!px-4 !py-2">
                  <IconExternal size={15} /> Live Demo
                </Button>
              )}
            </div>
          )}
        </div>
      </article>
      </HoverSpotlight>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="work" className="relative z-10 py-28 md:py-36" aria-label="Projects">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Selected Work"
          title="THINGS I'VE BUILT"
          lede="Premium case studies — each one a real problem turned into a working system."
        />

        <div className="space-y-12 md:space-y-16">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}