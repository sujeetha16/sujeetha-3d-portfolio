import { motion } from 'framer-motion'
import { SITE, SOCIALS } from '../../config/site.config'
import Button from '../ui/Button'
import Typewriter from '../ui/Typewriter'
import { IconGitHub } from '../ui/Icons'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 1.7 } },
}

const item = {
  hidden: { opacity: 0, y: 34, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: [0.21, 0.65, 0.35, 1] },
  },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen flex-col justify-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Blueprint grid accent */}
      <div aria-hidden="true" className="bg-grid absolute inset-0" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-7xl px-6 pt-24 lg:px-10"
      >
        {/* Eyebrow */}
        <motion.p
          variants={item}
          className="mb-6 inline-flex items-center gap-3 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest2 text-accent-bright backdrop-blur-sm sm:text-[11px]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {SITE.education} · {SITE.institution}
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={item}
          className="font-display text-[clamp(3rem,11vw,8rem)] font-bold leading-[0.95] tracking-tight text-white"
        >
          SUJEETHA&nbsp;S.
        </motion.h1>

        {/* Role */}
        <motion.p
          variants={item}
          className="mt-5 font-display text-xl font-semibold tracking-wide sm:text-2xl lg:text-3xl"
        >
          <span className="text-gradient">Data Science × AI × Software Engineering</span>
        </motion.p>

        {/* Rotating focus line */}
        <motion.p
          variants={item}
          className="mt-3 font-mono text-sm text-accent-bright/90 sm:text-base"
        >
          <Typewriter
            words={[
              'building intelligent systems',
              'designing data pipelines',
              'shipping full-stack apps',
              'turning data into decisions',
            ]}
          />
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="mt-7 max-w-2xl text-base leading-relaxed text-mist sm:text-lg"
        >
          “{SITE.tagline}”
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="#work" arrow>
            Explore My Work
          </Button>
          <Button href="#resume" variant="outline">
            View Resume
          </Button>
          <Button href={SOCIALS.github} variant="ghost" external className="gap-2">
            <IconGitHub size={16} />
            GitHub
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.8 }}
        className="group absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[9px] uppercase tracking-widest2 text-slate-500 transition-colors group-hover:text-slate-300">
          Scroll
        </span>
        <span className="flex h-12 w-7 items-start justify-center rounded-full border border-line p-1.5">
          <motion.span
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-accent-bright"
          />
        </span>
      </motion.a>
    </section>
  )
}