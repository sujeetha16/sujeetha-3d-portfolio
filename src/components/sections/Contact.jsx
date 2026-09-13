import { SITE, SOCIALS } from '../../config/site.config'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { IconMail, IconLinkedIn, IconGitHub } from '../ui/Icons'

/** CONTACT — final call to action. */
export default function Contact() {
  return (
    <section id="contact" className="relative z-10 py-28 md:py-40" aria-label="Contact">
      {/* Focal glow */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[420px] w-[720px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-3xl"
      />

      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <SectionHeading eyebrow="Contact" title="LET'S BUILD SOMETHING." align="center" />

        <Reveal delay={0.15}>
          <p className="mx-auto -mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            Have an interesting problem, project, collaboration, or opportunity?
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href={`mailto:${SITE.email}`} arrow>
              <IconMail size={16} />
              Email Me
            </Button>
            <Button href={SOCIALS.linkedin} variant="outline" external>
              <IconLinkedIn size={15} />
              LinkedIn
            </Button>
            <Button href={SOCIALS.github} variant="ghost" external>
              <IconGitHub size={16} />
              GitHub
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.35}>
          <p className="mt-12 font-mono text-[11px] tracking-wide text-slate-500">
            {SITE.email}
          </p>
        </Reveal>
      </div>
    </section>
  )
}