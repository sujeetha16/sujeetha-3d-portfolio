import { motion } from 'framer-motion'

/**
 * Consistent section header: mono eyebrow + display title + optional lede.
 * Scroll-triggered reveal, reduced-motion aware via MotionConfig.
 */
export default function SectionHeading({ eyebrow, title, lede, align = 'left' }) {
  const centered = align === 'center'
  return (
    <div className={`mb-14 md:mb-20 ${centered ? 'text-center' : ''}`}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-4 font-mono text-[11px] uppercase tracking-widest2 text-accent-bright"
        >
          {'// '}
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.65, delay: 0.08 }}
        className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.21, 0.65, 0.35, 1] }}
        className={`mt-4 block h-px w-24 origin-left bg-gradient-to-r from-accent to-transparent ${
          centered ? 'mx-auto origin-center' : ''
        }`}
      />
      {lede && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className={`mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-lg ${centered ? 'mx-auto' : ''}`}
        >
          {lede}
        </motion.p>
      )}
    </div>
  )
}