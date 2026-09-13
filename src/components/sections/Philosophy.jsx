import { motion } from 'framer-motion'
import { PHILOSOPHY } from '../../data/site-content'

const quoteAnim = {
  initial: { opacity: 0, y: 40, filter: 'blur(10px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, margin: '-120px' },
}

/** Full-screen cinematic philosophy statement. */
export default function Philosophy() {
  return (
    <section
      className="relative z-10 flex min-h-[90vh] items-center py-28"
      aria-label="Philosophy"
    >
      {/* Vignette to focus the statement */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(79,124,255,0.08),transparent_70%)]"
      />

      <div className="mx-auto w-full max-w-4xl px-6 text-center lg:px-10">
        <motion.p
          {...quoteAnim}
          transition={{ duration: 0.7 }}
          className="mb-8 font-mono text-[11px] uppercase tracking-widest2 text-accent-bright"
        >
          {'// Philosophy'}
        </motion.p>

        <motion.h2
          {...quoteAnim}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Don’t just learn technology.
          <br />
          <span className="text-gradient text-glow">Build something with it.</span>
        </motion.h2>

        <div className="mt-12 space-y-3">
          {PHILOSOPHY.lines.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.35 + i * 0.14 }}
              className="font-mono text-sm text-mist sm:text-base"
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  )
}