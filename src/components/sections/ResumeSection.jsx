import { SITE } from '../../config/site.config'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { IconDownload, IconExternal } from '../ui/Icons'

/**
 * RESUME — download + view. Points at public/resume.pdf
 * (replace that file with the final resume; no code changes needed).
 */
export default function ResumeSection() {
  return (
    <section id="resume" className="relative z-10 py-28 md:py-36" aria-label="Resume">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-3xl px-8 py-14 text-center shadow-card sm:px-14">
            {/* Accent glow */}
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
            />

            <SectionHeading
              eyebrow="Resume"
              title="WANT THE FULL STORY?"
              lede="A complete overview of my education, projects and technical skills — in one document."
              align="center"
            />

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button href={SITE.resumePath} download="Sujeetha_S_Resume.pdf" arrow>
                <IconDownload size={16} />
                Download My Resume
              </Button>
              <Button href={SITE.resumePath} variant="outline" external>
                <IconExternal size={15} />
                View Resume
              </Button>
            </div>

            <p className="mt-8 font-mono text-[10px] uppercase tracking-widest2 text-slate-600">
              PDF · {SITE.education} · {SITE.institution}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}