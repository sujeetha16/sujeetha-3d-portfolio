import { motion } from 'framer-motion'

/**
 * Generic scroll-triggered reveal wrapper.
 * Respects prefers-reduced-motion globally through MotionConfig.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  once = true,
  className = '',
  as = 'div',
}) {
  const MotionTag = motion[as] ?? motion.div
  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.65, 0.35, 1] }}
      className={className}
    >
      {children}
    </MotionTag>
  )
}